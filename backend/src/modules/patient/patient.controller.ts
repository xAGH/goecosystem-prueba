import { FastifyReply, FastifyRequest } from "fastify";
import { Prisma } from "../../generated/client";
import { sendError, sendSuccess } from "../../shared/http-response";
import {
  CreatePacienteBody,
  GetPacientesQuery,
  PacienteParams,
  UpdatePacienteBody,
} from "./patient.schema";

export const getPacientes = async (
  request: FastifyRequest<{ Querystring: GetPacientesQuery }>,
  reply: FastifyReply,
) => {
  const {
    page = 1,
    limit = 20,
    estado,
    prioridad,
    nombre,
    documento,
  } = request.query;

  const where: Prisma.PacienteWhereInput = {
    ...(estado && { estado }),
    ...(prioridad && { prioridad }),
    ...(nombre && {
      OR: [
        { nombreCompleto: { contains: nombre, mode: "insensitive" } },
        { documento: { contains: nombre } },
      ],
    }),
    ...(documento && { documento: { contains: documento } }),
  };

  const [data, total] = await Promise.all([
    request.server.prisma.paciente.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
    }),
    request.server.prisma.paciente.count({ where }),
  ]);

  return sendSuccess(reply, 200, { data, total, page, limit });
};

export const getPacienteById = async (
  request: FastifyRequest<{ Params: PacienteParams }>,
  reply: FastifyReply,
) => {
  const { id } = request.params;

  const patient = await request.server.prisma.paciente.findFirst({
    where: {
      id,
    },
    include: {
      eps: true,
    },
  });

  if (patient) {
    return sendSuccess(reply, 200, patient);
  } else {
    return sendError(
      reply,
      404,
      "PACIENTE_NO_ENCONTRADO",
      "No se encontró el paciente solicitado",
    );
  }
};

export const createPaciente = async (
  request: FastifyRequest<{ Body: CreatePacienteBody }>,
  reply: FastifyReply,
) => {
  const body = request.body;

  try {
    const paciente = await request.server.prisma.paciente.create({
      data: {
        tipoDocumento: body.tipoDocumento,
        documento: body.documento,
        nombreCompleto: body.nombreCompleto,
        fechaNacimiento: new Date(body.fechaNacimiento),
        genero: body.genero,
        telefono: body.telefono,
        correo: body.correo ?? null,
        epsCodigo: body.epsCodigo,
        ciudad: body.ciudad ?? null,
        prioridad: body.prioridad,
        estado: body.estado,
      },
    });

    return sendSuccess(reply, 201, paciente);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return sendError(
          reply,
          409,
          "DOCUMENTO_DUPLICADO",
          "Ya existe un paciente con ese tipo y número de documento",
        );
      }

      if (error.code === "P2003") {
        return sendError(
          reply,
          400,
          "EPS_INVALIDA",
          "El código de EPS informado no existe",
        );
      }
    }

    throw error;
  }
};

export const updatePaciente = async (
  request: FastifyRequest<{ Params: PacienteParams; Body: UpdatePacienteBody }>,
  reply: FastifyReply,
) => {
  const { id } = request.params;
  const body = request.body;

  try {
    const paciente = await request.server.prisma.paciente.update({
      where: { id },
      data: {
        ...(body.tipoDocumento && { tipoDocumento: body.tipoDocumento }),
        ...(body.documento && { documento: body.documento }),
        ...(body.nombreCompleto && { nombreCompleto: body.nombreCompleto }),
        ...(body.fechaNacimiento && {
          fechaNacimiento: new Date(body.fechaNacimiento),
        }),
        ...(body.genero && { genero: body.genero }),
        ...(body.telefono && { telefono: body.telefono }),
        ...(body.correo !== undefined && { correo: body.correo ?? null }),
        ...(body.epsCodigo && { epsCodigo: body.epsCodigo }),
        ...(body.ciudad !== undefined && { ciudad: body.ciudad ?? null }),
        ...(body.prioridad && { prioridad: body.prioridad }),
        ...(body.estado && { estado: body.estado }),
      },
    });

    return sendSuccess(reply, 200, paciente);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return sendError(
          reply,
          404,
          "PACIENTE_NO_ENCONTRADO",
          "No se encontró el paciente solicitado",
        );
      }

      if (error.code === "P2002") {
        return sendError(
          reply,
          409,
          "DOCUMENTO_DUPLICADO",
          "Ya existe un paciente con ese tipo y número de documento",
        );
      }

      if (error.code === "P2003") {
        return sendError(
          reply,
          400,
          "EPS_INVALIDA",
          "El código de EPS informado no existe",
        );
      }
    }

    throw error;
  }
};

export const deletePaciente = async (
  request: FastifyRequest<{ Params: PacienteParams }>,
  reply: FastifyReply,
) => {
  const { id } = request.params;

  try {
    await request.server.prisma.paciente.delete({ where: { id } });

    return sendSuccess(reply, 200, {
      message: "Paciente eliminado correctamente",
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return sendError(
          reply,
          404,
          "PACIENTE_NO_ENCONTRADO",
          "No se encontró el paciente solicitado",
        );
      }
    }

    throw error;
  }
};
