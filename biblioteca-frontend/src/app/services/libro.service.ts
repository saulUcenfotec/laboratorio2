import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private readonly baseUrl = `${environment.apiUrl}/libros`;

  constructor(private http: HttpClient) {}

  getLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.baseUrl);
  }

  getLibro(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.baseUrl}/${id}`);
  }

  buscarPorTitulo(titulo: string): Observable<Libro[]> {
    const params = new HttpParams().set('titulo', titulo);
    return this.http.get<Libro[]>(`${this.baseUrl}/buscar`, { params });
  }

  crearLibro(libro: Partial<Libro>): Observable<Libro> {
    return this.http.post<Libro>(this.baseUrl, libro);
  }

  actualizarLibro(id: number, libro: Partial<Libro>): Observable<Libro> {
    return this.http.put<Libro>(`${this.baseUrl}/${id}`, libro);
  }

  actualizarStock(id: number, cantidad: number): Observable<Libro> {
    return this.http.patch<Libro>(`${this.baseUrl}/${id}/stock`, { cantidadDisponible: cantidad });
  }
}
