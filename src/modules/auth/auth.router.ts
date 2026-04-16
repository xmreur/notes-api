import { Router } from "express";
import { validate } from "../../middlewares/validator.middleware.js";
import { LoginDTO, RegisterDTO } from "./auth.dto.js";
import { loginController, registerController } from "./auth.controller.js";

const authRouter = Router();

authRouter.post('/login', validate(LoginDTO), loginController);
authRouter.post('/register', validate(RegisterDTO), registerController);

export default authRouter;