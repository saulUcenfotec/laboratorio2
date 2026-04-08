import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const isAdmin = authService.isAuthenticated() && authService.getRole() === 'ADMIN';
  return isAdmin ? true : router.parseUrl('/libros');
};