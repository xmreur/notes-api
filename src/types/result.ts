export type Result<T, E = string> = | { ok: true, data: T } | { ok: false, error: E };

export const Ok = <T>(data: T): Result<T> => ({ ok: true, data });
export const Err = <E = string>(error: E): Result<never, E> => ({ ok: false, error });