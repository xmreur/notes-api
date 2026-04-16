import { type Request, type Response } from "express";
import type { TypedRequest } from "../../types/typed-request.js";
import { notesErrorHTTPMap } from "../../errors/notes.http.js";
import { handleResult } from "../../utils/handle-result.js";
import type { ChangeNotePrivacyInput, CreateNoteInput, ShareNoteInput, UpdateNoteContentInput } from "./notes.dto.js";
import { changeNotePrivacy, createNote, deleteNote, getNoteById, getNotes, getSharedNotes, shareNoteWithUser, unshareNoteWithUser, updateNoteContent } from "./notes.service.js";

export const createNoteController = async (req: TypedRequest<CreateNoteInput>, res: Response) => {
    const result = await createNote(req.body, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap, 201);
};

export const getNotesController = async (req: Request, res: Response) => {
    const result = await getNotes(req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap);
}

export const getNoteByIdController = async (req: Request<{ id: string }>, res: Response) => {
    const id = req.params.id;

    const result = await getNoteById(id, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap);
}

export const getNotesSharedWithUserController = async (req: Request, res: Response) => { 
    const result = await getSharedNotes(req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap);
}

export const deleteNoteController = async (req: Request<{ id: string }>, res: Response) => {
    const id = req.params.id;

    const result = await deleteNote(id, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap, 204);
}

export const shareNoteWithUserController = async (req: TypedRequest<{ id: string }, ShareNoteInput>, res: Response) => {

    const result = await shareNoteWithUser(req.body, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap, 204);
}

export const changeNotePrivacyController = async (req: TypedRequest<{ id: string }, ChangeNotePrivacyInput>, res: Response) => {
    
    const result = await changeNotePrivacy(req.body, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap);
}

export const updateNoteController = async (req: TypedRequest<{ id: string }, UpdateNoteContentInput>, res: Response) => {
    const id = req.params.id;

    const result = await updateNoteContent(id, req.body, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap);
}

export const unshareNoteWithUserController = async (req: TypedRequest<{ id: string }, ShareNoteInput>, res: Response) => {

    const result = await unshareNoteWithUser(req.body, req.user.sub);

    return handleResult(res, result, notesErrorHTTPMap, 204);
}