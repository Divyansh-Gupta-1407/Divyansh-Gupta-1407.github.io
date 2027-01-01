/**
 * A frozen worker in ForgeFlow, second by second.
 *
 * The times are an example that follows ForgeFlow's defaults: a 30 s lease, renewed
 * every 10 s; a sweep at most 10 s after it expires; a first retry after 1 to 2 s,
 * picked up by a check that runs every second.
 */
export const LEASE = 30;
export const END = 64;

export const at = {
  claimA: 0,
  renewA: 10,
  freezeA: 14,
  expire: 40,
  sweep: 44,
  due: 46,
  claimB: 48,
  wakeA: 54,
  renewB: 58,
  doneB: 60,
} as const;

/** Before it plays, and without JavaScript, the figure shows the finished story. */
export const REST: number = END;

/** Stops for Play when the visitor prefers reduced motion. */
export const KEY_MOMENTS: number[] = [at.claimA, at.renewA, at.freezeA, at.expire, at.sweep, at.claimB, at.wakeA, at.doneB];

export interface JobRow {
  status: "running" | "retrying" | "pending" | "succeeded";
  attempt: number;
  worker: string;
  lease: string;
}

export interface Moment {
  row: JobRow;
  note: string;
}

const held = (attempt: number, worker: string, left: number): JobRow => ({
  status: "running",
  attempt,
  worker,
  lease: left > 0 ? `${left} s left` : "expired",
});

/** The job's database row at second t, and what is happening. */
export function momentAt(t: number): Moment {
  if (t < at.renewA)
    return { row: held(1, "worker-a", LEASE - t), note: "Worker A claims the job and holds a 30-second lease." };
  if (t < at.freezeA)
    return { row: held(1, "worker-a", at.expire - t), note: "Worker A is alive, so it renews the lease." };
  if (t < at.expire)
    return {
      row: held(1, "worker-a", at.expire - t),
      note: "Worker A has frozen. Nobody knows yet, and the lease keeps running down.",
    };
  if (t < at.sweep)
    return { row: held(1, "worker-a", 0), note: "No renewal arrived. The next sweep will take the job back." };
  if (t < at.claimB)
    return {
      row: { status: t < at.due ? "retrying" : "pending", attempt: 1, worker: "null", lease: "null" },
      note: "The sweep takes the job back. It waits a moment before the next try.",
    };
  if (t < at.wakeA)
    return {
      row: held(2, "worker-b", at.claimB + LEASE - t),
      note: "Worker B claims it. The attempt number goes up by one.",
    };
  if (t < at.doneB)
    return {
      row: held(2, "worker-b", (t < at.renewB ? at.claimB : at.renewB) + LEASE - t),
      note: "Worker A wakes and reports success as attempt 1. No row matches, so nothing changes.",
    };
  return {
    row: { status: "succeeded", attempt: 2, worker: "worker-b", lease: "null" },
    note: "Worker B finishes. The job has one result.",
  };
}
