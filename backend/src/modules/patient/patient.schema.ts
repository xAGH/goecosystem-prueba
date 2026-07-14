import { Static, Type } from "@sinclair/typebox";

const TipoDocumentoEnum = Type.Union([
  Type.Literal("CC"),
  Type.Literal("TI"),
  Type.Literal("CE"),
  Type.Literal("PA"),
]);

const GeneroEnum = Type.Union([
  Type.Literal("MASCULINO"),
  Type.Literal("FEMENINO"),
  Type.Literal("OTRO"),
  Type.Literal("PREFIERE_NO_INFORMAR"),
]);

const PrioridadEnum = Type.Union([
  Type.Literal("ALTA"),
  Type.Literal("MEDIA"),
  Type.Literal("BAJA"),
]);

const EstadoPacienteEnum = Type.Union([
  Type.Literal("PENDIENTE"),
  Type.Literal("EN_ATENCION"),
  Type.Literal("ATENDIDO"),
]);

export const PacienteSchema = Type.Object({
  id: Type.Number(),
  tipoDocumento: TipoDocumentoEnum,
  documento: Type.String(),
  nombreCompleto: Type.String(),
  fechaNacimiento: Type.String({ format: "date" }),
  genero: GeneroEnum,
  telefono: Type.String(),
  correo: Type.Union([Type.String({ format: "email" }), Type.Null()]),
  epsCodigo: Type.String(),
  ciudad: Type.Union([Type.String(), Type.Null()]),
  prioridad: PrioridadEnum,
  estado: EstadoPacienteEnum,
  fechaCreacion: Type.String({ format: "date-time" }),
  fechaActualizacion: Type.Union([
    Type.String({ format: "date-time" }),
    Type.Null(),
  ]),
});

export const CreatePacienteBodySchema = Type.Object({
  tipoDocumento: TipoDocumentoEnum,
  documento: Type.String({ minLength: 1, maxLength: 20 }),
  nombreCompleto: Type.String({ minLength: 1, maxLength: 150 }),
  fechaNacimiento: Type.String({ format: "date" }),
  genero: GeneroEnum,
  telefono: Type.String({ minLength: 1, maxLength: 20 }),
  correo: Type.Optional(Type.String({ format: "email", maxLength: 150 })),
  epsCodigo: Type.String({ minLength: 1, maxLength: 10 }),
  ciudad: Type.Optional(Type.String({ maxLength: 80 })),
  prioridad: PrioridadEnum,
  estado: EstadoPacienteEnum,
});

export const UpdatePacienteBodySchema = Type.Partial(CreatePacienteBodySchema);

export const PacienteParamsSchema = Type.Object({
  id: Type.Integer({ minimum: 1 }),
});

export const GetPacientesQuerySchema = Type.Object({
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
  estado: Type.Optional(EstadoPacienteEnum),
  prioridad: Type.Optional(PrioridadEnum),
  nombre: Type.Optional(Type.String()),
  documento: Type.Optional(Type.String()),
});

export const PacientesListResponseSchema = Type.Object({
  data: Type.Array(PacienteSchema),
  total: Type.Number(),
  page: Type.Number(),
  limit: Type.Number(),
});

export const DeletePacienteResponseSchema = Type.Object({
  message: Type.String(),
});

export type Paciente = Static<typeof PacienteSchema>;
export type CreatePacienteBody = Static<typeof CreatePacienteBodySchema>;
export type UpdatePacienteBody = Static<typeof UpdatePacienteBodySchema>;
export type PacienteParams = Static<typeof PacienteParamsSchema>;
export type GetPacientesQuery = Static<typeof GetPacientesQuerySchema>;
