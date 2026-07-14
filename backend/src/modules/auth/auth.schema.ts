import { Static, Type } from "@sinclair/typebox";
import { successResponseSchema } from "../../shared/http-response";

export const LoginBodySchema = Type.Object({
  usuario: Type.String({ minLength: 1, maxLength: 50 }),
  password: Type.String({ minLength: 1 }),
});

export const LoginResponseSchema = successResponseSchema(
  Type.Object({
    token: Type.String(),
    usuario: Type.Object({
      id: Type.Number(),
      nombre: Type.String(),
      rol: Type.Union([Type.Literal("ADMIN"), Type.Literal("OPERADOR")]),
    }),
  }),
);

export type LoginBody = Static<typeof LoginBodySchema>;
export type LoginResponse = Static<typeof LoginResponseSchema>;
