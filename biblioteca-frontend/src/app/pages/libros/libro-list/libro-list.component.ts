import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { LibroService } from '../../../services/libro.service';
import { AuthService } from '../../../services/auth.service';
import { Libro } from '../../../models/libro.model';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './libro-list.component.html',
  styleUrls: ['./libro-list.component.css']
})
export class LibroListComponent implements OnInit {
  private fb = inject(FormBuilder);
  private libroService = inject(LibroService);
  private authService = inject(AuthService);
  private router = inject(Router);

  libros: Libro[] = [];
  searchForm = this.fb.group({ titulo: [''] });
  error = '';
  isAdmin = false;

  ngOnInit() {
    this.isAdmin = this.authService.getRole() === 'ADMIN';
    this.loadLibros();
  }

  loadLibros() {
    this.libroService.getLibros().subscribe({
      next: (data) => this.libros = data,
      error: () => this.error = 'No se pudieron cargar los libros.'
    });
  }

  buscar() {
    const titulo = this.searchForm.value.titulo || '';
    if (!titulo.trim()) {
      this.loadLibros();
      return;
    }
    this.libroService.buscarPorTitulo(titulo).subscribe({
      next: (data) => this.libros = data,
      error: () => this.error = 'No se encontró ningún libro con ese título.'
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/libros', id]);
  }
}
