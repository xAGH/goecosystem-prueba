import { Static, Type } from "@sinclair/typebox";

export const DashboardResponseSchema = Type.Object({
  totalPacientes: Type.Number(),
  porEstado: Type.Object({
    PENDIENTE: Type.Number(),
    EN_ATENCION: Type.Number(),
    ATENDIDO: Type.Number(),
  }),
  porPrioridad: Type.Object({
    ALTA: Type.Number(),
    MEDIA: Type.Number(),
    BAJA: Type.Number(),
  }),
});

export type DashboardResponse = Static<typeof DashboardResponseSchema>;
