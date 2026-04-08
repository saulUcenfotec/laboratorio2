import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LibroService } from '../../../services/libro.service';
import { Categoria, Libro } from '../../../models/libro.model';

@Component({
  selector: 'app-libro-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './libro-form.component.html',
  styleUrls: ['./libro-form.component.css']
})
export class LibroFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private libroService = inject(LibroService);

  form: FormGroup = this.fb.group({
    titulo: ['', [Validators.required]],
    autor: ['', [Validators.required]],
    isbn: ['', [Validators.required, Validators.pattern(/^[0-9]{13}$/)]],
    cantidadDisponible: [0, [Validators.required, Validators.min(0)]],
    categoria: [Categoria.CIENCIA, [Validators.required]]
  });

  categorias = Object.values(Categoria);
  error = '';
  isEdit = false;
  libroId: number | null = null;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEdit = true;
      this.libroId = id;
      this.libroService.getLibro(id).subscribe({
        next: (libro) => this.form.patchValue(libro),
        error: () => this.error = 'Error al cargar el libro.'
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.error = 'Complete todos los campos correctamente.';
      return;
    }

    const libroData = this.form.value as Partial<Libro>;
    if (this.isEdit && this.libroId) {
      this.libroService.actualizarLibro(this.libroId, libroData).subscribe({
        next: () => this.router.navigate(['/libros', this.libroId]),
        error: () => this.error = 'Error al actualizar el libro.'
      });
    } else {
      this.libroService.crearLibro(libroData).subscribe({
        next: () => this.router.navigate(['/libros']),
        error: () => this.error = 'Error al crear el libro.'
      });
    }
  }
}
