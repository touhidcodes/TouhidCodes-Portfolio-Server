import { z } from "zod";

const loginZodSchema = z.object({
  body: z.object({
    identifier: z.string().trim().min(1),
    password: z.string({
      required_error: "Password is required",
    }).min(1),
  }),
});

const refreshTokenZodSchema = z.object({
  cookies: z.object({
    refreshToken: z.string({
      required_error: "Refresh Token is required",
    }).min(1),
  }),
});

const changePasswordZodSchema = z.object({
  body: z.object({
    oldPassword: z.string({
      required_error: "Old password  is required",
    }).min(1),
    newPassword: z.string({
      required_error: "New password  is required",
    }).min(1),
  }),
});

export const AuthValidation = {
  loginZodSchema,
  refreshTokenZodSchema,
  changePasswordZodSchema,
};
