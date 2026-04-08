import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { map } from 'rxjs/operators';

/**
 * Componente de barra de navegación
 * Muestra enlaces según el estado de autenticación y el rol del usuario
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Observable que emite true si el usuario está autenticado
  isAuthenticated$ = this.authService.authChanges$.pipe(map(cred => !!cred));
  
  // Observable que emite true si el usuario tiene rol de ADMIN
  isAdmin$ = this.authService.authChanges$.pipe(map(cred => cred?.rol === 'ADMIN'));
  
  // Observable que emite el nombre del usuario autenticado
  currentUserName$ = this.authService.authChanges$.pipe(map(cred => cred?.nombre ?? ''));

  /** Cierra la sesión y redirige al login */
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
