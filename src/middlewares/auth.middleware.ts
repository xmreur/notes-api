import type { Request, Response, NextFunction } from "express";
import { verifyJwtToken } from "../lib/jwt.js";

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing or invalid authorization header" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Missing token" });
    }

    try {
        const payload = verifyJwtToken(token);
        req.user = payload;
        next();
    } catch (err) {
        console.log(err)
        return res.status(401).json({ message: "Invalid token" });
    }
}
