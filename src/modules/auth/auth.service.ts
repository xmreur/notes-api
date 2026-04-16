import { type LoginInput, type RegisterInput } from "./auth.dto.js";
import prisma from "../../lib/prisma.js";
import bcrypt from "bcryptjs";
import { Err, Ok } from "../../types/result.js";
import { AUTH_ERRORS } from "../../errors/auth.errors.js";
import jwt from "jsonwebtoken";
import { signJwtToken } from "../../lib/jwt.js";

const SALT_ROUNDS = 12;


export const login = async (dto: LoginInput) => {

    const { email, password } = dto;

    const user = await prisma.user.findUnique({
        where: {
            email,
        }
    });

    if (!user) {
        // bcrypt hash to prevent user enumeration attacks
        await bcrypt.hash("dummy", SALT_ROUNDS);
        return Err(AUTH_ERRORS.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return Err(AUTH_ERRORS.INVALID_CREDENTIALS);
    }

    const payload = {
        sub: user.id,
        email: user.email,
        name: user.name || '',
    }

    const token = signJwtToken(payload);

    return Ok({ user: { id: user.id, email: user.email }, token });

}

export const register = async (dto: RegisterInput) => {
    const { email, password, name } = dto;

    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        }
    });

    if (existingUser) {
        return Err(AUTH_ERRORS.EMAIL_ALREADY_IN_USE);
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
        }
    });

    const payload = {
        sub: newUser.id,
        email: newUser.email,
        name: newUser.name || '',
    }
    const token = signJwtToken(payload);
    return Ok({ user: { id: newUser.id, email: newUser.email }, token });
}
