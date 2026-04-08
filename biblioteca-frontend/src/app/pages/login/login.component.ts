import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Componente de inicio de sesión
 * Autentica al usuario con cédula (10 dígitos) y contraseña (mínimo 6 caracteres)
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Formulario reactivo con validaciones
  form: FormGroup = this.fb.group({
    cedula: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // Mensaje de error
  error = '';

  /**
   * Autentica al usuario
   * Si es exitoso, redirige a la pagina de libros
   */
  submit() {
    if (this.form.invalid) {
      this.error = 'Complete todos los campos correctamente.';
      return;
    }

    const { cedula, password } = this.form.value;
    this.authService.login(cedula, password).subscribe({
      next: () => this.router.navigate(['/libros']),
      error: () => this.error = 'No se pudo iniciar sesion. Intente nuevamente.'
    });
  }
}
