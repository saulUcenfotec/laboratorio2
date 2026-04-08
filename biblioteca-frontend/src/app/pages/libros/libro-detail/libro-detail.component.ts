import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LibroService } from '../../../services/libro.service';
import { Libro } from '../../../models/libro.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-libro-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './libro-detail.component.html',
  styleUrls: ['./libro-detail.component.css']
})
export class LibroDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private libroService = inject(LibroService);
  private authService = inject(AuthService);

  libro: Libro | null = null;
  error = '';
  isAdmin = false;

  ngOnInit() {
    this.isAdmin = this.authService.getRole() === 'ADMIN';
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.libroService.getLibro(id).subscribe({
        next: (data) => this.libro = data,
        error: () => this.error = 'No se encontró el libro.'
      });
    }
  }

  async changeStock(delta: number) {
    if (!this.libro) {
      return;
    }
    const nuevoStock = this.libro.cantidadDisponible + delta;
    if (nuevoStock < 0) {
      return;
    }
    this.libroService.actualizarStock(this.libro.id, nuevoStock).subscribe({
      next: (data) => this.libro = data,
      error: () => this.error = 'Error al actualizar el stock.'
    });
  }
}
