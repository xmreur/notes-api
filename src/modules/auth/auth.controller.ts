import type { Response } from "express";
import type { LoginInput, RegisterInput } from "./auth.dto.js";
import type { TypedRequest } from "../../types/typed-request.js";
import * as authService from "./auth.service.js";
import { handleResult } from "../../utils/handle-result.js";
import { authErrorHTTPMap } from "../../errors/auth.http.js";

export const loginController = async (req: TypedRequest<LoginInput>, res: Response) => {

    const result = await authService.login(req.body);

    return handleResult(res, result, authErrorHTTPMap);
}

export const registerController = async (req: TypedRequest<RegisterInput>, res: Response) => {
    
    const result = await authService.register(req.body);

    return handleResult(res, result, authErrorHTTPMap, 201);
}