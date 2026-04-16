import type { Response } from "express";
import type { Result } from "../types/result.js";

export const handleResult = <T, E extends string>(
    res: Response,
    result: Result<T, E>,
    map: Record<E, { status: number; message: string }>,
    successStatus: number = 200
) => {
    if (result.ok) {
        if (successStatus === 204) {
            return res.sendStatus(204);
        }

        return res.status(successStatus).json(result.data);
    }

    const err = map[result.error];

    if (!err) {
        return res.status(500).json({
            message: "Unknown error",
        });
    }

    return res.status(err.status).json({
        error: err.message,
    });
};