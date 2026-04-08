import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Componente de registro de nuevos usuarios
 * Requiere: nombre, cedula (10 digitos), email valido y contrasena (minimo 6 caracteres)
 */
@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Formulario reactivo con validaciones
  form: FormGroup = this.fb.group({
    nombre: ['', [Validators.required]],
    cedula: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // Mensaje de estado
  message = '';

  /**
   * Registra un nuevo usuario
   * Si es exitoso, redirige al login despues de 1.2 segundos
   */
  submit() {
    if (this.form.invalid) {
      this.message = 'Complete todos los campos correctamente.';
      return;
    }

    this.authService.register(this.form.value).subscribe({
      next: () => {
        this.message = 'Registro exitoso. Redirigiendo a login...';
        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: (error) => {
        if (error.status === 409) {
          this.message = 'La cedula ya esta registrada.';
        } else {
          this.message = 'Error en el registro. Intenta de nuevo.';
        }
      }
    });
  }
}
