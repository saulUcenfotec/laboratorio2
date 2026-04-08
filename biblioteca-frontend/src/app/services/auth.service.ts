import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RegistroRequest } from '../models/registro-request.model';
import { environment } from '../../environments/environment';
import { Rol } from '../models/usuario.model';

/** Interfaz para almacenar las credenciales del usuario autenticado */
interface Credentials {
  cedula: string;
  password: string;
  rol: Rol;
  nombre?: string;
}

/**
 * Servicio de autenticación
 * Gestiona el login, logout, sesiones y autenticación HTTP Basic
 * Implementa timeout automático de 10 minutos de inactividad
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Observable reactivo con los cambios de credenciales
  private credentials$ = new BehaviorSubject<Credentials | null>(null);
  public readonly authChanges$ = this.credentials$.asObservable();
  
  // ID del timeout para la sesión
  private timeoutId: any;

  constructor(private http: HttpClient) {
    // Restaurar credenciales guardadas en sessionStorage si existen
    const stored = sessionStorage.getItem('biblioteca-credentials');
    if (stored) {
      this.credentials$.next(JSON.parse(stored) as Credentials);
      if (this.isAuthenticated()) {
        this.startTimeout();
      }
    }
  }

  /**
   * Registra un nuevo usuario
   * @param request Datos del usuario a registrar (nombre, cedula, email, password)
   * @returns Observable con la respuesta del servidor
   */
  register(request: RegistroRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/registro`, request);
  }

  /**
   * Autentica un usuario con cédula y contraseña
   * Valida las credenciales contra /api/v1/libros
   * Obtiene el nombre del usuario y el rol
   * Almacena las credenciales en sessionStorage e inicia el timeout
   * @param cedula - Cédula del usuario
   * @param password - Contraseña del usuario
   * @returns Observable<boolean> - true si la autenticación fue exitosa
   */
  login(cedula: string, password: string): Observable<boolean> {
    const token = btoa(`${cedula}:${password}`);
    const headers = new HttpHeaders({ Authorization: `Basic ${token}` });

    // Validar credenciales haciendo una petición GET
    return this.http.get(`${environment.apiUrl}/libros`, { headers }).pipe(
      tap(() => {
        // Determinar si es admin o usuario normal basado en la cédula
        const rol = cedula === '0000000000' ? Rol.ADMIN : Rol.USER;
        
        // Intentar obtener los datos del usuario
        this.http.get(`${environment.apiUrl}/usuarios/${cedula}`, { headers }).subscribe({
          next: (user: any) => {
            const credentials: Credentials = { cedula, password, rol, nombre: user.nombre };
            this.credentials$.next(credentials);
            sessionStorage.setItem('biblioteca-credentials', JSON.stringify(credentials));
            this.startTimeout();
          },
          error: () => {
            // Si falla, usar la cédula como nombre
            const credentials: Credentials = { cedula, password, rol, nombre: cedula };
            this.credentials$.next(credentials);
            sessionStorage.setItem('biblioteca-credentials', JSON.stringify(credentials));
            this.startTimeout();
          }
        });
      }),
      map(() => true),
      catchError(() => of(false))
    );
  }

  /** Cierra la sesión del usuario */
  logout(): void {
    this.credentials$.next(null);
    sessionStorage.removeItem('biblioteca-credentials');
    this.clearTimeout();
  }

  /** Verifica si hay un usuario autenticado */
  isAuthenticated(): boolean {
    return !!this.credentials$.value;
  }

  /** Obtiene los headers HTTP con autenticación Basic */
  getAuthHeaders(): HttpHeaders {
    const credentials = this.credentials$.value;
    const headers = new HttpHeaders();
    if (!credentials) {
      return headers;
    }
    const token = btoa(`${credentials.cedula}:${credentials.password}`);
    return headers.set('Authorization', `Basic ${token}`);
  }

  /** Obtiene el rol del usuario autenticado */
  getRole(): Rol | null {
    return this.credentials$.value?.rol ?? null;
  }

  /** Obtiene la cédula del usuario autenticado */
  getCedula(): string | null {
    return this.credentials$.value?.cedula ?? null;
  }

  /** Inicia el timeout de 10 minutos de inactividad */
  private startTimeout() {
    this.clearTimeout();
    this.timeoutId = setTimeout(() => this.logout(), 600000); // 10 minutos
  }

  /** Limpia el timeout actual */
  private clearTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  /** Reinicia el timeout de inactividad (se llama en cada actividad del usuario) */
  public resetTimeout() {
    if (this.isAuthenticated()) {
      this.startTimeout();
    }
  }
}
