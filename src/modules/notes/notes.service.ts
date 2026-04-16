import { NOTES_ERRORS } from "../../errors/notes.errors.js";
import prisma from "../../lib/prisma.js";
import { Err, Ok } from "../../types/result.js";
import type { ChangeNotePrivacyInput, CreateNoteInput, ShareNoteInput, UpdateNoteContentInput } from "./notes.dto.js";

export const createNote = async (dto: CreateNoteInput, userId: string) => {

    const { title, content } = dto;

    // Check if user exists
    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return Err(NOTES_ERRORS.USER_NOT_FOUND);
    }

    const note = await prisma.note.create({
        data: {
            title,
            content,
            userId,
        }
    });

    return Ok(note);
}

export const getNotes = async (userId: string) => {

    // Check if user exists
    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return Err(NOTES_ERRORS.USER_NOT_FOUND);
    }

    const notes = await prisma.note.findMany({
        where: { userId },
    });

    return Ok(notes);
}

export const getNoteById = async (noteId: string, userId: string) => {

    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    const isSharedWithUser = await prisma.noteShare.findFirst({
        where: {
            noteId,
            userId,
        }
    });

    if (note.userId !== userId && note.privacy === "PRIVATE" && !isSharedWithUser) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    return Ok(note);
}

export const getSharedNotes = async (userId: string) => {

    // Check if user exists
    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        return Err(NOTES_ERRORS.USER_NOT_FOUND);
    }

    const notes = await prisma.noteShare.findMany({
        where: { userId },
        include: {
            note: true,
        },
    });
    
    return Ok(notes.map(n => n.note).filter(note => note.privacy !== "PRIVATE"));
}

export const deleteNote = async (noteId: string, userId: string) => {
    
    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    if (note.userId !== userId) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    await prisma.note.delete({
        where: { id: noteId },
    });

    return Ok(null);
}

export const changeNotePrivacy = async (dto: ChangeNotePrivacyInput, userId: string) => {
    const { noteId, privacy } = dto;

    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    if (note.userId !== userId) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    const updatedNote = await prisma.note.update({
        where: { id: noteId },
        data: { privacy },
    });

    return Ok(updatedNote);
}

export const shareNoteWithUser = async (dto: ShareNoteInput, userId: string) => {
    const { noteId, userId: targetUserId } = dto;

    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    if (note.userId !== userId) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    // Check if the user to share with exists
    const shareWithUser = await prisma.user.findUnique({
        where: { id: targetUserId },
    });

    if (!shareWithUser) {
        return Err(NOTES_ERRORS.USER_NOT_FOUND);
    }

    await prisma.noteShare.create({
        data: {
            noteId,
            userId: targetUserId,
        }
    });

    return Ok(null);
}

export const updateNoteContent = async (noteId: string, dto: Partial<UpdateNoteContentInput>, userId: string) => {

    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    if (note.userId !== userId) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    const updatedNote = await prisma.note.update({
        where: { id: noteId },
        data: {
            title: dto.title ?? note.title,
            content: dto.content ?? note.content,
        },
    });

    return Ok(updatedNote);
}

export const unshareNoteWithUser = async (dto: ShareNoteInput, userId: string) => {
    const { noteId, userId: targetUserId } = dto;

    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        return Err(NOTES_ERRORS.NOTE_NOT_FOUND);
    }

    if (note.userId !== userId) {
        return Err(NOTES_ERRORS.NOT_AUTHORIZED);
    }

    // Check if the user to unshare with exists
    const shareWithUser = await prisma.user.findUnique({
        where: { id: targetUserId },
    });

    if (!shareWithUser) {
        return Err(NOTES_ERRORS.USER_NOT_FOUND);
    }

    await prisma.noteShare.deleteMany({
        where: {
            noteId,
            userId: targetUserId,
        }
    });

    return Ok(null);
}