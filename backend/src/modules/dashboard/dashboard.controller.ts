import { FastifyReply, FastifyRequest } from "fastify";
import { sendSuccess } from "../../shared/http-response";

export const getDashboard = async (
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  const pacientes = request.server.prisma.paciente;
  const [totalPacientes, pendiente, enAtencion, atendido, alta, media, baja] =
    await Promise.all([
      pacientes.count(),
      pacientes.count({ where: { estado: "PENDIENTE" } }),
      pacientes.count({ where: { estado: "EN_ATENCION" } }),
      pacientes.count({ where: { estado: "ATENDIDO" } }),
      pacientes.count({ where: { prioridad: "ALTA" } }),
      pacientes.count({ where: { prioridad: "MEDIA" } }),
      pacientes.count({ where: { prioridad: "BAJA" } }),
    ]);

  return sendSuccess(reply, 200, {
    totalPacientes,
    porEstado: {
      PENDIENTE: pendiente,
      EN_ATENCION: enAtencion,
      ATENDIDO: atendido,
    },
    porPrioridad: {
      ALTA: alta,
      MEDIA: media,
      BAJA: baja,
    },
  });
};
