export const NOTES_ERRORS = {
    NOTE_NOT_FOUND: "NOTE_NOT_FOUND",
    NOT_AUTHORIZED: "NOT_AUTHORIZED",
    USER_NOT_FOUND: "USER_NOT_FOUND",
} as const;

export type NotesError = typeof NOTES_ERRORS[keyof typeof NOTES_ERRORS];