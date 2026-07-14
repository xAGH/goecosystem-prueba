export interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    usuario: {
      id: number;
      nombre: string;
      rol: 'ADMIN' | 'OPERADOR';
    };
  };
}
