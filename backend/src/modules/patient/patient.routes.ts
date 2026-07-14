import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { successResponseSchema } from "../../shared/http-response";
import {
  createPaciente,
  deletePaciente,
  getPacienteById,
  getPacientes,
  updatePaciente,
} from "./patient.controller";
import {
  CreatePacienteBodySchema,
  DeletePacienteResponseSchema,
  GetPacientesQuerySchema,
  PacienteParamsSchema,
  PacienteSchema,
  PacientesListResponseSchema,
  UpdatePacienteBodySchema,
} from "./patient.schema";

const getPacientesSchema = {
  tags: ["Patients"],
  summary: "Listar pacientes",
  querystring: GetPacientesQuerySchema,
  response: {
    200: successResponseSchema(PacientesListResponseSchema),
  },
} as const;

const getPacienteByIdSchema = {
  tags: ["Patients"],
  summary: "Obtener paciente por ID",
  params: PacienteParamsSchema,
  response: {
    200: successResponseSchema(PacienteSchema),
  },
} as const;

const createPacienteSchema = {
  tags: ["Patients"],
  summary: "Crear paciente",
  body: CreatePacienteBodySchema,
  response: {
    201: successResponseSchema(PacienteSchema),
  },
} as const;

const updatePacienteSchema = {
  tags: ["Patients"],
  summary: "Actualizar paciente",
  params: PacienteParamsSchema,
  body: UpdatePacienteBodySchema,
  response: {
    200: successResponseSchema(PacienteSchema),
  },
} as const;

const deletePacienteSchema = {
  tags: ["Patients"],
  summary: "Eliminar paciente",
  params: PacienteParamsSchema,
  response: {
    200: successResponseSchema(DeletePacienteResponseSchema),
  },
} as const;

const patientRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get(
    "/patients",
    { preHandler: fastify.authenticate, schema: getPacientesSchema },
    getPacientes,
  );

  fastify.get(
    "/patients/:id",
    { preHandler: fastify.authenticate, schema: getPacienteByIdSchema },
    getPacienteById,
  );

  fastify.post(
    "/patients",
    { preHandler: fastify.authenticate, schema: createPacienteSchema },
    createPaciente,
  );

  fastify.patch(
    "/patients/:id",
    { preHandler: fastify.authenticate, schema: updatePacienteSchema },
    updatePaciente,
  );

  fastify.delete(
    "/patients/:id",
    { preHandler: fastify.authenticate, schema: deletePacienteSchema },
    deletePaciente,
  );
};

export default patientRoutes;
