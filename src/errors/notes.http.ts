import { NOTES_ERRORS, type NotesError } from "./notes.errors.js";

type HttpErrorMap = Record<
    NotesError,
    { status: number; message: string }
>;

export const notesErrorHTTPMap: HttpErrorMap = {
    [NOTES_ERRORS.NOTE_NOT_FOUND]: {
        status: 404,
        message: "Note not found",
    },
    [NOTES_ERRORS.NOT_AUTHORIZED]: {
        status: 403,
        message: "Not authorized to access this note",
    },
    [NOTES_ERRORS.USER_NOT_FOUND]: {
        status: 404,
        message: "User not found",
    },
};