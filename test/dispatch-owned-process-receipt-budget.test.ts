import { describe, expect, test } from "bun:test";
import type { readFileSync } from "node:fs";
import {
  OWNED_PROCESS_QUIESCENCE_SCOPE,
  OWNED_PROCESS_TIMING_MS,
  OWNED_SUPERVISOR_RECEIPT_KEY,
} from "../src/dispatch/owned-process-contract.js";
import { waitForOwnedSupervisorReceipt } from "../src/dispatch/owned-process-launch-receipt.js";
import { OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE } from "../src/dispatch/owned-process-transient-fs.js";
import {
  PROCESS_START_IDENTITY_PROBE_TIMEOUT_MS,
  RUNTIME_PLATFORM,
} from "../src/durability/process-identity-contract.js";

describe("owned supervisor receipt budget (issue #846)", () => {
  test("cli receipt budget covers the supervisor worst case", () => {
    // Invariant: the parent's cli_pid receipt deadline must strictly cover the
    // supervisor's internal worst path (bindAck round trip + CLI spawn +
    // WINDOWS_COLD_START start-identity probe + receipt write, which may retry
    // for FS_RETRY_BUDGET on Windows) so a slow but
    // alive probe can never trip a false "receipt timed out" (issue #846).
    expect(OWNED_PROCESS_TIMING_MS.CLI_RECEIPT_TIMEOUT).toBe(
      PROCESS_START_IDENTITY_PROBE_TIMEOUT_MS.WINDOWS_COLD_START + 8_000,
    );
  });

  test("supervisor boot budget keeps cold-start slack", () => {
    // Cold bun boot + antivirus scan of the spawned supervisor script before
    // it can write its first receipt (issue #846).
    expect(OWNED_PROCESS_TIMING_MS.SUPERVISOR_BOOT).toBe(4_000);
  });

  test("a Windows rename retry leaves the cli receipt budget 6s for the bind ack and spawn", () => {
    // Only the cli_pid write can lose a rename race: the first receipt renames onto a file that
    // does not exist yet. Pinning both values keeps the 6s left for the bind ack round trip and
    // the CLI spawn from shrinking unnoticed if either budget changes.
    expect(OWNED_PROCESS_TIMING_MS.FS_RETRY_BUDGET).toBe(2_000);
    expect(
      OWNED_PROCESS_TIMING_MS.CLI_RECEIPT_TIMEOUT -
        PROCESS_START_IDENTITY_PROBE_TIMEOUT_MS.WINDOWS_COLD_START -
        OWNED_PROCESS_TIMING_MS.FS_RETRY_BUDGET,
    ).toBe(6_000);
  });

  test("receipt timeout names the elapsed budget and the last observation", () => {
    let calls = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.SUPERVISOR_PID, {
        now: () => (calls++ === 0 ? 0 : Number.MAX_SAFE_INTEGER),
        readFileSync: (() => {
          throw new Error("must not read after deadline");
        }) as never,
      }),
    ).toThrow(/owned supervisor supervisor_pid receipt timed out after 4000ms \(last read: none\)/);
  });

  test("cli receipt timeout reports an absent receipt file", () => {
    let calls = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => (calls++ < 2 ? 0 : Number.MAX_SAFE_INTEGER),
        readFileSync: (() => {
          throw Object.assign(new Error("receipt file absent"), { code: "ENOENT" });
        }) as never,
      }),
    ).toThrow(
      /owned supervisor cli_pid receipt timed out after 18000ms \(last read: receipt file absent\)/,
    );
  });

  test("cli receipt timeout reports an incomplete receipt file", () => {
    let calls = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => (calls++ < 2 ? 0 : Number.MAX_SAFE_INTEGER),
        readFileSync: (() => {
          throw new SyntaxError("Unexpected end of JSON input");
        }) as never,
      }),
    ).toThrow(
      /owned supervisor cli_pid receipt timed out after 18000ms \(last read: receipt file incomplete\)/,
    );
  });

  test("cli receipt timeout reports an invalid receipt file", () => {
    let calls = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => (calls++ < 2 ? 0 : Number.MAX_SAFE_INTEGER),
        readFileSync: (() => JSON.stringify({ nope: 1 })) as never,
      }),
    ).toThrow(
      /owned supervisor cli_pid receipt timed out after 18000ms \(last read: receipt file invalid\)/,
    );
  });

  // Windows CI flake: the parent's 10ms poll opened the receipt while the supervisor renamed over
  // it. A lost race is retried until the deadline instead of failing the launch.
  test.each(Object.values(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE))(
    "a %s read of the receipt is retried on Windows, not fatal",
    (code) => {
      let reads = 0;
      const receipt = waitForOwnedSupervisorReceipt(
        "receipt.json",
        OWNED_SUPERVISOR_RECEIPT_KEY.SUPERVISOR_PID,
        {
          now: () => 0,
          platform: RUNTIME_PLATFORM.WINDOWS,
          readFileSync: (() => {
            if (reads++ === 0) throw Object.assign(new Error("in use"), { code });
            return JSON.stringify({
              [OWNED_SUPERVISOR_RECEIPT_KEY.SUPERVISOR_PID]: 42,
              [OWNED_SUPERVISOR_RECEIPT_KEY.CONTAINMENT]:
                OWNED_PROCESS_QUIESCENCE_SCOPE.WINDOWS_JOB,
            });
          }) as never,
        },
      );
      expect(reads).toBe(2);
      expect(receipt[OWNED_SUPERVISOR_RECEIPT_KEY.SUPERVISOR_PID]).toBe(42);
    },
  );

  test("a receipt that stays busy times out naming the error code", () => {
    let calls = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => (calls++ < 2 ? 0 : Number.MAX_SAFE_INTEGER),
        platform: RUNTIME_PLATFORM.WINDOWS,
        readFileSync: (() => {
          throw Object.assign(new Error("in use"), {
            code: OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE.NOT_PERMITTED,
          });
        }) as never,
      }),
    ).toThrow(
      /owned supervisor cli_pid receipt timed out after 18000ms \(last read: receipt file busy \(EPERM\)\)/,
    );
  });

  test("on POSIX the same codes are real permission errors and fail the launch at once", () => {
    let reads = 0;
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => 0,
        platform: RUNTIME_PLATFORM.LINUX,
        readFileSync: (() => {
          reads++;
          throw Object.assign(new Error("permission denied"), {
            code: OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE.ACCESS_DENIED,
          });
        }) as never,
      }),
    ).toThrow(/permission denied/);
    expect(reads).toBe(1);
  });

  test("a non-transient read error still fails the launch at once", () => {
    expect(() =>
      waitForOwnedSupervisorReceipt("receipt.json", OWNED_SUPERVISOR_RECEIPT_KEY.CLI_PID, {
        now: () => 0,
        platform: RUNTIME_PLATFORM.WINDOWS,
        readFileSync: (() => {
          throw Object.assign(new Error("is a directory"), { code: "EISDIR" });
        }) as never,
      }),
    ).toThrow(/is a directory/);
  });
});
