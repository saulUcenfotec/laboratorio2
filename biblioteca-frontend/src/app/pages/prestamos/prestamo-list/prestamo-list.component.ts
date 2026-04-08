import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrestamoService } from '../../../services/prestamo.service';
import { Prestamo, EstadoPrestamo } from '../../../models/prestamo.model';
import { AuthService } from '../../../services/auth.service';

/**
 * Componente para listar préstamos
 * - Usuarios normales ven solo sus propios préstamos
 * - Administradores ven todos los préstamos del sistema
 */
@Component({
  selector: 'app-prestamo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prestamo-list.component.html',
  styleUrls: ['./prestamo-list.component.css']
})
export class PrestamoListComponent implements OnInit {
  private prestamoService = inject(PrestamoService);
  private authService = inject(AuthService);

  // Lista de préstamos a mostrar
  prestamos: Prestamo[] = [];
  
  // Mensajes de error y éxito
  error = '';
  success = '';
  
  // Determina el nivel de acceso del usuario
  isAdmin = this.authService.getRole() === 'ADMIN';

  // Enumeración de estados de préstamos
  EstadoPrestamo = EstadoPrestamo;

  ngOnInit() {
    this.loadPrestamos();
  }

  /**
   * Carga los préstamos según el rol del usuario
   * - Admin: carga todos los préstamos del sistema
   * - Usuario: carga solo sus propios préstamos
   */
  loadPrestamos() {
    if (this.isAdmin) {
      this.loadAllPrestamos();
    } else {
      this.loadUserPrestamos();
    }
  }

  /**
   * Carga todos los préstamos del sistema (solo para admin)
   */
  private loadAllPrestamos() {
    this.prestamoService.getAllPrestamos().subscribe({
      next: (data) => {
        this.prestamos = this.sortPrestamos(data);
      },
      error: () => this.error = 'No se pudieron cargar los préstamos.'
    });
  }

  /**
   * Carga los préstamos del usuario logueado
   */
  private loadUserPrestamos() {
    const cedula = this.authService.getCedula();
    if (cedula) {
      this.prestamoService.getPrestamosPorUsuario(cedula).subscribe({
        next: (data) => {
          this.prestamos = this.sortPrestamos(data);
        },
        error: () => this.error = 'No se pudieron cargar sus préstamos.'
      });
    }
  }

  /**
   * Ordena los préstamos: primero los activos, luego los devueltos
   * @param prestamosData - Array de préstamos a ordenar
   * @returns Array ordenado
   */
  private sortPrestamos(prestamosData: Prestamo[]): Prestamo[] {
    return prestamosData.sort((a, b) => {
      // Los activos van primero
      if (a.estado === EstadoPrestamo.ACTIVO && b.estado !== EstadoPrestamo.ACTIVO) {
        return -1;
      }
      if (a.estado !== EstadoPrestamo.ACTIVO && b.estado === EstadoPrestamo.ACTIVO) {
        return 1;
      }
      // Si ambos tienen el mismo estado, mantienen su orden original
      return 0;
    });
  }

  /**
   * Devuelve un préstamo y recarga la lista
   * @param id - ID del préstamo a devolver
   */
  devolver(id: number) {
    this.prestamoService.devolverPrestamo(id).subscribe({
      next: () => {
        this.success = 'Préstamo devuelto correctamente.';
        this.loadPrestamos();
      },
      error: (error) => {
        this.error = error?.error?.message || 'Error al devolver el préstamo.';
      }
    });
  }
}
