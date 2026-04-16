import { type Request } from "express";

export type TypedRequest<
  P = {},
  B = any,
  Q = any
> = Request<P, any, B, Q>;