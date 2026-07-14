import { Type, type TSchema } from "@sinclair/typebox";
import type { FastifyReply } from "fastify";

export const successResponseSchema = <T extends TSchema>(dataSchema: T) =>
  Type.Object({
    success: Type.Literal(true),
    data: dataSchema,
  });

export const ErrorResponseSchema = Type.Object({
  success: Type.Literal(false),
  error: Type.Object({
    code: Type.String(),
    message: Type.String(),
  }),
});

export function sendSuccess<T>(reply: FastifyReply, statusCode: number, data: T) {
  return reply.code(statusCode).send({ success: true as const, data });
}

export function sendError(
  reply: FastifyReply,
  statusCode: number,
  code: string,
  message: string,
) {
  return reply
    .code(statusCode)
    .send({ success: false as const, error: { code, message } });
}
