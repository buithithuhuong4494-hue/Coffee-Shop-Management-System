import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.daDangNhap()) {
    return true;
  }

  if (authService.laQuanLy()) {
    return router.createUrlTree(['/dashboard']);
  }

  if (authService.laBanHang()) {
    return router.createUrlTree(['/don-hang']);
  }

  return true;
};