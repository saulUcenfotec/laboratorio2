import { Component, OnInit, inject } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

/**
 * Componente raíz de la aplicación
 * Configura los listeners de actividad del usuario para resetear el timeout de sesión
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Biblioteca Digital';
  private authService = inject(AuthService);

  ngOnInit() {
    // Eventos que resetean el timeout de inactividad
    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll'];
    activityEvents.forEach(event => {
      document.addEventListener(event, () => this.authService.resetTimeout());
    });
  }
}