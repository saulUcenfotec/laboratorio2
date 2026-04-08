import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LibroService } from '../../../services/libro.service';
import { PrestamoService } from '../../../services/prestamo.service';
import { Libro } from '../../../models/libro.model';
import { AuthService } from '../../../services/auth.service';

/**
 * Componente para crear un nuevo prestamo
 * - Usuarios normales: crean prestamos solo para ellos mismos
 * - Admins: pueden crear prestamos para cualquier usuario ingresando su cedula
 */
@Component({
  selector: 'app-prestamo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prestamo-form.component.html',
  styleUrls: ['./prestamo-form.component.css']
})
export class PrestamoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private libroService = inject(LibroService);
  private prestamoService = inject(PrestamoService);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Determina si el usuario actual es admin
  isAdmin = this.authService.getRole() === 'ADMIN';

  // Formulario reactivo para crear prestamo
  form: FormGroup = this.fb.group({
    cedula: ['', this.isAdmin ? [Validators.required, Validators.pattern(/^[0-9]{10}$/)] : []],
    libroId: ['', [Validators.required]]
  });

  // Lista de libros disponibles para prestar
  librosDisponibles: Libro[] = [];
  
  // Mensaje de error
  error = '';

  ngOnInit() {
    this.loadLibros();
  }

  /**
   * Carga los libros disponibles para prestar
   */
  private loadLibros() {
    this.libroService.getLibros().subscribe({
      next: (data) => this.librosDisponibles = data.filter(l => l.cantidadDisponible > 0),
      error: () => this.error = 'No se pudieron cargar los libros disponibles.'
    });
  }

  /**
   * Crea un nuevo prestamo
   * Si es admin, usa la cedula ingresada; si es usuario normal, usa su propia cedula
   */
  submit() {
    if (this.form.invalid) {
      this.error = 'Complete todos los campos correctamente.';
      return;
    }

    // Obtener cedula: del formulario si es admin, o de sesion si es usuario normal
    let cedula: string | null = null;
    if (this.isAdmin) {
      cedula = this.form.value.cedula;
    } else {
      cedula = this.authService.getCedula();
    }

    if (!cedula) {
      this.error = 'No se pudo obtener la cedula.';
      return;
    }

    const request = {
      cedula: cedula,
      libroId: Number(this.form.value.libroId)
    };

    this.prestamoService.crearPrestamo(request).subscribe({
      next: () => this.router.navigate(['/prestamos']),
      error: (error) => {
        if (error.status === 404) {
          this.error = 'Usuario o libro no encontrado.';
        } else {
          this.error = error?.error?.message || 'Error al crear el préstamo.';
        }
      }
    });
  }
}
