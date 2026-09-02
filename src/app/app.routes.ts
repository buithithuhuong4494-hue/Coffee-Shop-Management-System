import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { NhanVienComponent } from './pages/nhan-vien/nhan-vien';
import { DanhMucThucUongComponent } from './pages/danh-muc-thuc-uong/danh-muc-thuc-uong';
import { ThucUongComponent } from './pages/thuc-uong/thuc-uong';
import { NguyenLieuComponent } from './pages/nguyen-lieu/nguyen-lieu';
import { PhieuNhapComponent } from './pages/phieu-nhap/phieu-nhap';
import { PhieuXuatComponent } from './pages/phieu-xuat/phieu-xuat';
import { DonHangComponent } from './pages/don-hang/don-hang';
import { HoaDonComponent } from './pages/hoa-don/hoa-don';
import { LoginComponent } from './pages/login/login';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard]
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['QuanLy']
    }
  },

  {
    path: 'nhan-vien',
    component: NhanVienComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['QuanLy']
    }
  },

  {
    path: 'danh-muc-thuc-uong',
    component: DanhMucThucUongComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['BanHang', 'QuanLy']
    }
  },

  {
    path: 'thuc-uong',
    component: ThucUongComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['BanHang', 'QuanLy']
    }
  },

  {
    path: 'nguyen-lieu',
    component: NguyenLieuComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['QuanLy']
    }
  },

  {
    path: 'phieu-nhap',
    component: PhieuNhapComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['QuanLy']
    }
  },

  {
    path: 'phieu-xuat',
    component: PhieuXuatComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['QuanLy']
    }
  },

  {
    path: 'don-hang',
    component: DonHangComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['BanHang', 'QuanLy']
    }
  },

  {
    path: 'hoa-don',
    component: HoaDonComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['BanHang', 'QuanLy']
    }
  }
];