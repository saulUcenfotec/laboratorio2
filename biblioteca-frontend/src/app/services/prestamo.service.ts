import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prestamo } from '../models/prestamo.model';
import { PrestamoRequest } from '../models/prestamo-request.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PrestamoService {
  private readonly baseUrl = `${environment.apiUrl}/prestamos`;

  constructor(private http: HttpClient) {}

  getPrestamosPorUsuario(cedula: string): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(`${this.baseUrl}/usuario/${cedula}`);
  }

  getAllPrestamos(): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(this.baseUrl);
  }

  crearPrestamo(request: PrestamoRequest): Observable<Prestamo> {
    return this.http.post<Prestamo>(this.baseUrl, request);
  }

  devolverPrestamo(id: number): Observable<Prestamo> {
    return this.http.patch<Prestamo>(`${this.baseUrl}/${id}/devolver`, {});
  }
}
