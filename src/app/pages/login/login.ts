import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  tenDangNhap: string = '';
  matKhau: string = '';

  dangDangNhap: boolean = false;
  thongBaoLoi: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  dangNhap(): void {
    this.thongBaoLoi = '';

    if (!this.tenDangNhap.trim() || !this.matKhau.trim()) {
      this.thongBaoLoi = 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.';
      return;
    }

    this.dangDangNhap = true;

    this.authService.dangNhap({
      tenDangNhap: this.tenDangNhap.trim(),
      matKhau: this.matKhau
    }).subscribe({
      next: (response) => {
        console.log('Đăng nhập thành công:', response);

        this.dangDangNhap = false;

        if (response.vaiTro === 'QuanLy') {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/don-hang']);
        }
      },

      error: (error) => {
        console.error('Lỗi đăng nhập:', error);

        this.dangDangNhap = false;

        this.thongBaoLoi =
          error?.error?.message ||
          'Đăng nhập thất bại. Vui lòng thử lại.';
      }
    });
  }
}