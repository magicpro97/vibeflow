import { RUNTIME_PLATFORM } from "../durability/process-identity-contract.js";

/**
 * The owned parent and supervisor hand off through receipt, status and bind ack files: the parent
 * polls every SUPERVISOR_STATUS_POLL ms and the supervisor polls the bind ack every BIND_ACK_POLL
 * ms. Windows refuses to replace or open a file another process holds open mid-read or mid-rename,
 * with these codes. Losing that race once killed the supervisor at random on the Windows
 * owned-process CI job: before its cli_pid receipt (parent: "receipt timed out ... receipt file
 * invalid") or after the CLI exited (dispatch `ok: false` despite complete output). On POSIX the
 * same codes are real permission errors and fail at once.
 */
export const OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE = Object.freeze({
  ACCESS_DENIED: "EACCES",
  BUSY: "EBUSY",
  NOT_PERMITTED: "EPERM",
} as const);

export type OwnedProcessTransientFsErrorCode =
  (typeof OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE)[keyof typeof OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE];

export const OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES = Object.freeze(
  Object.values(OWNED_PROCESS_TRANSIENT_FS_ERROR_CODE),
) as readonly OwnedProcessTransientFsErrorCode[];

/** True only on Windows, where these codes mean a lost handoff race rather than a denial. */
export function isOwnedProcessTransientFsError(code: unknown, platform: string): boolean {
  return (
    platform === RUNTIME_PLATFORM.WINDOWS &&
    typeof code === "string" &&
    (OWNED_PROCESS_TRANSIENT_FS_ERROR_CODES as readonly string[]).includes(code)
  );
}

/**
 * The same helpers, injected into the owned supervisor child process. They expect `fs`,
 * `TIMING_MS`, `TRANSIENT_FS_ERROR_CODE`, `RECEIPT_KEY` and `RECEIPT_PHASE` bindings from the
 * enclosing supervisor script. The retry pause is synchronous on purpose: it keeps each write
 * ordered with the process.exit paths that follow a terminal status write, and the budget bounds
 * how long forwarding stalls.
 */
export const OWNED_SUPERVISOR_FS_SCRIPT = String.raw`
const transientFsError = (error) =>
  process.platform === ${JSON.stringify(RUNTIME_PLATFORM.WINDOWS)} &&
  Boolean(error && Object.values(TRANSIENT_FS_ERROR_CODE).includes(error.code));
const pauseSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const write = (path, value) => {
  const temp = path + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(value) + "\n", { mode: 0o600 });
  const deadline = Date.now() + TIMING_MS.FS_RETRY_BUDGET;
  for (;;) {
    try {
      fs.renameSync(temp, path);
      return;
    } catch (error) {
      if (!transientFsError(error) || Date.now() >= deadline) throw error;
      pauseSync(TIMING_MS.FS_RETRY_POLL);
    }
  }
};
// The parent creates the bind ack with a plain write, so a poll can read it empty or partial.
// Bun and Node word that SyntaxError differently; either way it means "not written yet".
const bindAckNotReady = (error) =>
  Boolean(error && (error.code === "ENOENT" || error instanceof SyntaxError || transientFsError(error)));
const waitForBindAckAt = (path) =>
  new Promise((resolve, reject) => {
    const deadline = Date.now() + TIMING_MS.SUPERVISOR_BOOT;
    let lastNotReady = "absent";
    const read = () => {
      try {
        const parsed = JSON.parse(fs.readFileSync(path, "utf8"));
        if (!parsed || parsed[RECEIPT_KEY.PHASE] !== RECEIPT_PHASE.BIND_ACK) throw new Error("owned supervisor bind ack invalid");
        resolve();
        return;
      } catch (error) {
        if (!bindAckNotReady(error)) {
          reject(error);
          return;
        }
        lastNotReady = String((error && error.message) || error);
      }
      if (Date.now() >= deadline) {
        reject(new Error("owned supervisor bind ack timed out (last read: " + lastNotReady + ")"));
        return;
      }
      setTimeout(read, TIMING_MS.BIND_ACK_POLL);
    };
    read();
  });
`;
