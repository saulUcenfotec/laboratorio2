import { Libro } from './libro.model';
import { Usuario } from './usuario.model';

export enum EstadoPrestamo {
  ACTIVO = 'ACTIVO',
  DEVUELTO = 'DEVUELTO'
}

export interface Prestamo {
  id: number;
  fechaPrestamo: string;
  fechaDevolucion: string | null;
  estado: EstadoPrestamo;
  libro: Libro;
  usuario: Usuario;
}