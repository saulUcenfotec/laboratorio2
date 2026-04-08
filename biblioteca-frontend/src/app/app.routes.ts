import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { LibroListComponent } from './pages/libros/libro-list/libro-list.component';
import { LibroFormComponent } from './pages/libros/libro-form/libro-form.component';
import { LibroDetailComponent } from './pages/libros/libro-detail/libro-detail.component';
import { PrestamoListComponent } from './pages/prestamos/prestamo-list/prestamo-list.component';
import { PrestamoFormComponent } from './pages/prestamos/prestamo-form/prestamo-form.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'libros', component: LibroListComponent, canActivate: [authGuard] },
  { path: 'libros/nuevo', component: LibroFormComponent, canActivate: [adminGuard] },
  { path: 'libros/:id', component: LibroDetailComponent, canActivate: [authGuard] },
  { path: 'libros/:id/editar', component: LibroFormComponent, canActivate: [adminGuard] },
  { path: 'prestamos', component: PrestamoListComponent, canActivate: [authGuard] },
  { path: 'prestamos/nuevo', component: PrestamoFormComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/libros', pathMatch: 'full' },
  { path: '**', redirectTo: '/libros' }
];