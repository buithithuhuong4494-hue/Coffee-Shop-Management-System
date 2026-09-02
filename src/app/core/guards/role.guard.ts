import { inject } from '@angular/core';
import {
  CanActivateFn,
  ActivatedRouteSnapshot,
  Router
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.daDangNhap()) {
    router.navigate(['/login']);
    return false;
  }

  const vaiTroChoPhep =
    route.data?.['roles'] as string[] | undefined;

  const vaiTroHienTai =
    authService.layVaiTro();

  if (
    vaiTroChoPhep &&
    vaiTroHienTai &&
    vaiTroChoPhep.includes(vaiTroHienTai)
  ) {
    return true;
  }

  if (vaiTroHienTai === 'BanHang') {
    router.navigate(['/don-hang']);
  } else if (vaiTroHienTai === 'QuanLy') {
    router.navigate(['/dashboard']);
  } else {
    router.navigate(['/login']);
  }

  return false;
};