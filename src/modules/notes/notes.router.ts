import { Router } from "express";
import { validate } from "../../middlewares/validator.middleware.js";
import { ChangeNotePrivacyDTO, CreateNoteDTO, ShareNoteDTO, UpdateNoteContentDTO } from "./notes.dto.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { 
    changeNotePrivacyController,
    createNoteController, 
    deleteNoteController, 
    getNoteByIdController, 
    getNotesController, 
    getNotesSharedWithUserController, 
    shareNoteWithUserController,
    unshareNoteWithUserController,
    updateNoteController
} from "./notes.controller.js";

const notesRouter = Router();

notesRouter.use(authMiddleware);

notesRouter.post('/', validate(CreateNoteDTO), createNoteController);
notesRouter.get('/', getNotesController);
notesRouter.get('/shared', getNotesSharedWithUserController);
notesRouter.post('/share', validate(ShareNoteDTO), shareNoteWithUserController);
notesRouter.delete('/share', validate(ShareNoteDTO), unshareNoteWithUserController);
notesRouter.patch('/privacy', validate(ChangeNotePrivacyDTO), changeNotePrivacyController);

notesRouter.get('/:id', getNoteByIdController);
notesRouter.patch('/:id', validate(UpdateNoteContentDTO), updateNoteController);
notesRouter.delete('/:id', deleteNoteController);

export default notesRouter;