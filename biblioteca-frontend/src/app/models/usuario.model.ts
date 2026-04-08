export enum Rol {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface Usuario {
  id: number;
  nombre: string;
  cedula: string;
  email: string;
  rol: Rol;
}