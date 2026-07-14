export interface DashboardMetricsResponse {
  success: true;
  data: DashboardMetricsDetail;
}

export interface DashboardMetricsDetail {
  totalPacientes: number;
  porEstado: {
    PENDIENTE: number;
    EN_ATENCION: number;
    ATENDIDO: number;
  };
  porPrioridad: {
    ALTA: number;
    MEDIA: number;
    BAJA: number;
  };
}
