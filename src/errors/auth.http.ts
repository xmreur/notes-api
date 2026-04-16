import { AUTH_ERRORS, type AuthError } from "./auth.errors.js";
type HttpErrorMap = Record<
    AuthError,
    { status: number; message: string }
>;

export const authErrorHTTPMap: HttpErrorMap = {
    [AUTH_ERRORS.INVALID_CREDENTIALS]: {
        status: 401,
        message: "Invalid email or password",
    },
    [AUTH_ERRORS.EMAIL_ALREADY_IN_USE]: {
        status: 400,
        message: "Email already in use",
    },
}