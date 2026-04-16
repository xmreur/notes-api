import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || "1d";

const JWT_EXPIRATION_SECONDS = (() => {
    const match = JWT_EXPIRATION.match(/^(\d+)([smhd])$/);
    if (!match) {
        throw new Error("Invalid JWT_EXPIRATION format. Use a number followed by 's', 'm', 'h', or 'd'.");
    }
    const valuePart = match[1];
    if (!valuePart) {
        throw new Error("Invalid JWT_EXPIRATION format. Missing numeric value.");
    }
    const value = parseInt(valuePart, 10);
    const unit = match[2];
    switch (unit) {
        case 's': return value;
        case 'm': return value * 60;
        case 'h': return value * 60 * 60;
        case 'd': return value * 60 * 60 * 24;
        default: throw new Error("Invalid time unit in JWT_EXPIRATION. Use 's', 'm', 'h', or 'd'.");
    }
})();

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is not set");
}

export type JwtPayload = {
    sub: string; // user ID
    email: string;
    name: string;
}

export const signJwtToken = (payload: JwtPayload) => {
    return jwt.sign(payload, JWT_SECRET!, { expiresIn: JWT_EXPIRATION_SECONDS });
}

export const verifyJwtToken = (token: string): JwtPayload => {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
}