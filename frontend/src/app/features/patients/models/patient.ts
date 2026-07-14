export type TipoDocumento = 'CC' | 'TI' | 'CE' | 'PA';
export type Genero = 'MASCULINO' | 'FEMENINO';
export type Prioridad = 'ALTA' | 'MEDIA' | 'BAJA';
export type EstadoPaciente = 'PENDIENTE' | 'EN_ATENCION' | 'ATENDIDO';

export interface Patient {
  id: number;
  tipoDocumento: TipoDocumento;
  documento: string;
  nombreCompleto: string;
  fechaNacimiento: string;
  genero: Genero;
  telefono: string;
  correo: string;
  epsCodigo: string;
  ciudad: string;
  prioridad: Prioridad;
  estado: EstadoPaciente;
  fechaCreacion: string;
  fechaActualizacion: string;
}

export type PatientPayload = Omit<Patient, 'id' | 'fechaCreacion' | 'fechaActualizacion'>;

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
