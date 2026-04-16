export const AUTH_ERRORS = {
    INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
    EMAIL_ALREADY_IN_USE: "EMAIL_ALREADY_IN_USE",
} as const;

export type AuthError = typeof AUTH_ERRORS[keyof typeof AUTH_ERRORS];