// The owned supervisor and its parent hand off through small JSON files that each side polls
// every 10ms. On Windows a rename onto a file the other side has open fails with
// EPERM/EACCES/EBUSY, and Bun reports an empty bind ack as "JSON Parse error: Unexpected EOF"
// (not Node's "Unexpected end of JSON input"). Either one used to kill the supervisor at random
// on the Windows owned-process CI job. These tests run the exact helper text the supervisor runs,
// with its clock, timers, platform and fs replaced so every outcome is deterministic.
import { describe, expect, test } from "bun:test";
import {
  OWNED_PROCESS_TIMING_MS,
  OWNED_SUPERVISOR_RECEIPT_KEY,
  OWNED_SUPERVISOR_RECEIPT_PHASE,
} from "../src/dispatch/owned-process-contract.js";
import { OWNED_SUPERVISOR_SCRIPT } from "../src/dispatch/owned-process-launch.js";
import {
  OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE,
  OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES,
  OWNED_SUPERVISOR_FS_SCRIPT,
  isOwnedProcessTransientFsError,
} from "../src/dispatch/owned-process-transient-fs.js";
import { RUNTIME_PLATFORM } from "../src/durability/process-identity-contract.js";

interface SupervisorFsHelpers {
  write: (path: string, value: unknown) => void;
  bindAckNotReady: (error: unknown) => boolean;
  waitForBindAckAt: (path: string) => Promise<void>;
}

interface FakeFs {
  writes: Array<[string, string]>;
  renames: Array<[string, string]>;
  renameAttempts: number;
  reads: number;
  writeFileSync: (path: string, data: string) => void;
  renameSync: (from: string, to: string) => void;
  readFileSync: (path: string) => string;
}

/** A fake fs: renameSync fails with `renameCode` `renameFailures` times; reads replay `reads`. */
function fakeFs(
  renameCode: string,
  renameFailures: number,
  reads: Array<() => string> = [],
): FakeFs {
  const fs: FakeFs = {
    writes: [],
    renames: [],
    renameAttempts: 0,
    reads: 0,
    writeFileSync: (path, data) => {
      fs.writes.push([path, data]);
    },
    renameSync: (from, to) => {
      fs.renameAttempts++;
      if (fs.renameAttempts <= renameFailures)
        throw Object.assign(new Error(`${renameCode}: rename ${from}`), { code: renameCode });
      fs.renames.push([from, to]);
    },
    readFileSync: () => {
      const next = reads[Math.min(fs.reads, reads.length - 1)];
      fs.reads++;
      if (!next) throw Object.assign(new Error("absent"), { code: "ENOENT" });
      return next();
    },
  };
  return fs;
}

/** A clock that only moves when the helpers pause or schedule a timer. */
interface FakeClock {
  now: number;
}

function loadHelpers(
  fs: FakeFs,
  options: {
    platform?: string;
    timing?: { [Key in keyof typeof OWNED_PROCESS_TIMING_MS]?: number };
  } = {},
): { helpers: SupervisorFsHelpers; clock: FakeClock } {
  const clock: FakeClock = { now: 0 };
  // Same free bindings the enclosing supervisor script declares, plus the globals the helpers
  // read time and pause through, shadowed so no test waits on the real clock.
  const factory = new Function(
    "fs",
    "TIMING_MS",
    "TRANSIENT_FS_ERROR_CODE",
    "RECEIPT_KEY",
    "RECEIPT_PHASE",
    "process",
    "Date",
    "Atomics",
    "setTimeout",
    `${OWNED_SUPERVISOR_FS_SCRIPT}\nreturn { write, bindAckNotReady, waitForBindAckAt };`,
  );
  const helpers = factory(
    fs,
    { ...OWNED_PROCESS_TIMING_MS, ...options.timing },
    OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE,
    OWNED_SUPERVISOR_RECEIPT_KEY,
    OWNED_SUPERVISOR_RECEIPT_PHASE,
    { platform: options.platform ?? RUNTIME_PLATFORM.WINDOWS },
    { now: () => clock.now },
    {
      wait: (_buffer: unknown, _index: number, _value: number, ms: number) => {
        clock.now += ms;
      },
    },
    (callback: () => void, ms: number) => {
      clock.now += ms;
      queueMicrotask(callback);
    },
  ) as SupervisorFsHelpers;
  return { helpers, clock };
}

function failWith(code: string, message = "in use"): () => string {
  return () => {
    throw Object.assign(new Error(message), { code });
  };
}

const VALID_ACK = () =>
  JSON.stringify({
    [OWNED_SUPERVISOR_RECEIPT_KEY.PHASE]: OWNED_SUPERVISOR_RECEIPT_PHASE.BIND_ACK,
  });

describe("owned supervisor file handoff on Windows", () => {
  test("the supervisor script runs these helpers instead of its own copies", () => {
    expect(OWNED_SUPERVISOR_SCRIPT).toContain(OWNED_SUPERVISOR_FS_SCRIPT);
    expect(OWNED_SUPERVISOR_SCRIPT).toContain(
      "const waitForBindAck = () => waitForBindAckAt(bindAck);",
    );
  });

  test.each([...OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES])(
    "a %s rename onto a file the parent is reading is retried until it lands",
    (code) => {
      const fs = fakeFs(code, 3);
      loadHelpers(fs).helpers.write("receipt.json", { cli_pid: 7 });
      expect(fs.renameAttempts).toBe(4);
      expect(fs.writes).toEqual([["receipt.json.tmp", '{"cli_pid":7}\n']]);
      expect(fs.renames).toEqual([["receipt.json.tmp", "receipt.json"]]);
    },
  );

  test("on POSIX a permission error on rename is thrown at once, not retried", () => {
    const fs = fakeFs(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE.NOT_PERMITTED, 1);
    const { helpers } = loadHelpers(fs, { platform: RUNTIME_PLATFORM.LINUX });
    expect(() => helpers.write("status.json", {})).toThrow(/EPERM/);
    expect(fs.renameAttempts).toBe(1);
  });

  test("the parent-side guard retries the same codes, and only on Windows", () => {
    for (const code of OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES) {
      expect(isOwnedProcessTransientFsError(code, RUNTIME_PLATFORM.WINDOWS)).toBe(true);
      expect(isOwnedProcessTransientFsError(code, RUNTIME_PLATFORM.LINUX)).toBe(false);
      expect(isOwnedProcessTransientFsError(code, RUNTIME_PLATFORM.DARWIN)).toBe(false);
    }
    expect(isOwnedProcessTransientFsError("ENOENT", RUNTIME_PLATFORM.WINDOWS)).toBe(false);
    expect(Object.isFrozen(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES)).toBe(true);
  });

  test("a non-transient rename error is thrown at once", () => {
    const fs = fakeFs("EXDEV", 1);
    expect(() => loadHelpers(fs).helpers.write("status.json", {})).toThrow(/EXDEV/);
    expect(fs.renameAttempts).toBe(1);
  });

  test("a rename that stays blocked gives up exactly when the retry budget runs out", () => {
    const fs = fakeFs(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE.NOT_PERMITTED, Number.MAX_SAFE_INTEGER);
    const { helpers, clock } = loadHelpers(fs, {
      timing: { FS_RETRY_BUDGET: 50, FS_RETRY_POLL: 10 },
    });
    expect(() => helpers.write("status.json", {})).toThrow(/EPERM/);
    // Attempts at t=0,10,20,30,40,50; the one at t=50 meets the deadline and is rethrown.
    expect(fs.renameAttempts).toBe(6);
    expect(clock.now).toBe(50);
    expect(fs.renames).toEqual([]);
  });

  test("the bind ack wait rides out empty, partial, Bun-worded and busy reads", async () => {
    const fs = fakeFs("EPERM", 0, [
      failWith("ENOENT", "absent"),
      () => "",
      () => '{"phase":',
      () => {
        // Bun's wording for the same truncated read, which the old message check missed.
        throw new SyntaxError("JSON Parse error: Unexpected EOF");
      },
      failWith(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE.BUSY),
      VALID_ACK,
    ]);
    await loadHelpers(fs).helpers.waitForBindAckAt("bind-ack.json");
    expect(fs.reads).toBe(6);
  });

  test("the bind ack timeout names the last read error", async () => {
    const partial = '{"phase":';
    const fs = fakeFs("EPERM", 0, [() => partial]);
    const { helpers, clock } = loadHelpers(fs);
    // The host runtime's own wording for this truncated read (Bun and Node differ).
    const parseMessage = (() => {
      try {
        JSON.parse(partial);
      } catch (error) {
        return (error as Error).message;
      }
      throw new Error("expected the partial ack not to parse");
    })();
    await expect(helpers.waitForBindAckAt("bind-ack.json")).rejects.toThrow(
      `owned supervisor bind ack timed out (last read: ${parseMessage})`,
    );
    expect(clock.now).toBe(OWNED_PROCESS_TIMING_MS.SUPERVISOR_BOOT);
  });

  test("a bind ack with the wrong phase is rejected on the first read", async () => {
    const fs = fakeFs("EPERM", 0, [() => JSON.stringify({ phase: "something-else" })]);
    await expect(loadHelpers(fs).helpers.waitForBindAckAt("bind-ack.json")).rejects.toThrow(
      "owned supervisor bind ack invalid",
    );
    expect(fs.reads).toBe(1);
  });

  test("an unreadable bind ack path is rejected on the first read", async () => {
    const fs = fakeFs("EPERM", 0, [failWith("EISDIR", "is a directory")]);
    await expect(loadHelpers(fs).helpers.waitForBindAckAt("bind-ack.json")).rejects.toThrow(
      "is a directory",
    );
    expect(fs.reads).toBe(1);
  });

  test.each([...OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES])(
    "on POSIX a %s bind ack read is a real error, not a retry",
    async (code) => {
      const fs = fakeFs("EPERM", 0, [failWith(code)]);
      const { helpers } = loadHelpers(fs, { platform: RUNTIME_PLATFORM.LINUX });
      await expect(helpers.waitForBindAckAt("bind-ack.json")).rejects.toThrow("in use");
      expect(fs.reads).toBe(1);
    },
  );
});
