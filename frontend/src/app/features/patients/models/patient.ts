export type TipoDocumento = 'CC' | 'TI' | 'CE' | 'PA';
export type Genero = 'MASCULINO' | 'FEMENINO' | 'OTRO' | 'PREFIERE_NO_INFORMAR';
export type Prioridad = 'ALTA' | 'MEDIA' | 'BAJA';
export type EstadoPaciente = 'PENDIENTE' | 'EN_ATENCION' | 'ATENDIDO';

export interface Eps {
  codigo: string;
  nombre: string;
}

export interface Patient {
  id: number;
  tipoDocumento: TipoDocumento;
  documento: string;
  nombreCompleto: string;
  fechaNacimiento: string;
  genero: Genero;
  telefono: string;
  correo: string | null;
  epsCodigo: string;
  eps?: Eps;
  ciudad: string | null;
  prioridad: Prioridad;
  estado: EstadoPaciente;
  fechaCreacion: string;
  fechaActualizacion: string | null;
}

export type PatientPayload = Omit<
  Patient,
  'id' | 'eps' | 'fechaCreacion' | 'fechaActualizacion'
>;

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
