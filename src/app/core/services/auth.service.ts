import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DangNhapRequest {
  tenDangNhap: string;
  matKhau: string;
}

export interface DangNhapResponse {
  message: string;
  tenDangNhap: string;
  vaiTro: 'BanHang' | 'QuanLy';
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/DangNhap`;

  constructor(private http: HttpClient) { }

  dangNhap(data: DangNhapRequest): Observable<DangNhapResponse> {
    return this.http
      .post<DangNhapResponse>(this.apiUrl, data)
      .pipe(
        tap(response => {
          localStorage.setItem(
            'tenDangNhap',
            response.tenDangNhap
          );

          localStorage.setItem(
            'vaiTro',
            response.vaiTro
          );

          localStorage.setItem(
            'token',
            response.token
          );
        })
      );
  }

  daDangNhap(): boolean {
    return !!this.layToken();
  }

  layToken(): string | null {
    return localStorage.getItem('token');
  }

  layTenDangNhap(): string | null {
    return localStorage.getItem('tenDangNhap');
  }

  layVaiTro(): string | null {
    return localStorage.getItem('vaiTro');
  }

  laQuanLy(): boolean {
    return this.layVaiTro() === 'QuanLy';
  }

  laBanHang(): boolean {
    return this.layVaiTro() === 'BanHang';
  }

  dangXuat(): void {
    localStorage.removeItem('tenDangNhap');
    localStorage.removeItem('vaiTro');
    localStorage.removeItem('token');
  }
}