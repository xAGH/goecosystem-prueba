import bcrypt from "bcrypt";
import { FastifyReply, FastifyRequest } from "fastify";
import { sendError, sendSuccess } from "../../shared/http-response";
import { LoginBody } from "./auth.schema";

export const login = async (
  request: FastifyRequest<{ Body: LoginBody }>,
  reply: FastifyReply,
) => {
  const { usuario, password } = request.body;

  const userFound = await request.server.prisma.usuario.findUnique({
    where: { usuario },
  });

  if (!userFound || !userFound.activo) {
    return sendError(
      reply,
      401,
      "INVALID_CREDENTIALS",
      "Usuario o contraseña incorrectos",
    );
  }

  const passwordValida = await bcrypt.compare(password, userFound.passwordHash);

  if (!passwordValida) {
    return sendError(
      reply,
      401,
      "INVALID_CREDENTIALS",
      "Usuario o contraseña incorrectos",
    );
  }

  const token = request.server.jwt.sign(
    {
      id: userFound.id,
      usuario: userFound.usuario,
      rol: userFound.rol,
    },
    { expiresIn: "8h" },
  );

  return sendSuccess(reply, 200, {
    token,
    usuario: {
      id: userFound.id,
      nombre: userFound.nombre,
      rol: userFound.rol,
    },
  });
};
