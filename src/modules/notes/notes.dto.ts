import { z } from "zod";

export const CreateNoteDTO = z.object({
    title: z.string().min(1).max(255),
    content: z.string().min(1).max(5000),
});
export type CreateNoteInput = z.infer<typeof CreateNoteDTO>;

export const ShareNoteDTO = z.object({
    noteId: z.uuid(),
    userId: z.uuid(),
});
export type ShareNoteInput = z.infer<typeof ShareNoteDTO>;

export const ChangeNotePrivacyDTO = z.object({
    noteId: z.uuid(),
    privacy: z.enum(["PRIVATE", "SHARED", "PUBLIC"]),
});
export type ChangeNotePrivacyInput = z.infer<typeof ChangeNotePrivacyDTO>;

export const UpdateNoteContentDTO = z.object({
    title: z.string().min(1).max(255).optional(),
    content: z.string().min(1).max(5000).optional(),
});
export type UpdateNoteContentInput = z.infer<typeof UpdateNoteContentDTO>;