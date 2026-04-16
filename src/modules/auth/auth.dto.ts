import { z } from 'zod';

export const LoginDTO = z.object({
    email: z.email(),
    password: z.string().min(8)
});
export type LoginInput = z.infer<typeof LoginDTO>;

export const RegisterDTO = z.object({
    email: z.email(),
    password: z.string().min(8),
    name: z.string().min(2)
});
export type RegisterInput = z.infer<typeof RegisterDTO>;