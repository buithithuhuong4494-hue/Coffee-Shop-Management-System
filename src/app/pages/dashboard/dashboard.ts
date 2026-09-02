import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { DashboardService }
  from '../../core/services/dashboard.service';

import { Dashboard }
  from '../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  dashboard: Dashboard | null = null;

  dangTai: boolean = true;

  get thongKe7Ngay() {
  return this.dashboard?.thongKe7Ngay ?? [];
}

get doanhThuLonNhat(): number {
  const danhSach = this.thongKe7Ngay.map(
    item => item.doanhThu
  );

  return danhSach.length > 0
    ? Math.max(...danhSach)
    : 0;
}

get soDonHangLonNhat(): number {
  const danhSach = this.thongKe7Ngay.map(
    item => item.soDonHang
  );

  return danhSach.length > 0
    ? Math.max(...danhSach)
    : 0;
}

layChieuCaoDoanhThu(
  doanhThu: number
): number {

  if (this.doanhThuLonNhat === 0) {
    return 0;
  }

  return (
    doanhThu /
    this.doanhThuLonNhat
  ) * 100;
}

layChieuCaoDonHang(
  soDonHang: number
): number {

  if (this.soDonHangLonNhat === 0) {
    return 0;
  }

  return (
    soDonHang /
    this.soDonHangLonNhat
  ) * 100;
}

dinhDangNgay(
  ngay: string
): string {

  const date = new Date(
    `${ngay}T00:00:00`
  );

  return date.toLocaleDateString(
    'vi-VN',
    {
      day: '2-digit',
      month: '2-digit'
    }
  );
}
  
  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.dangTai = true;

    this.dashboardService
      .getDashboard()
      .subscribe({

        next: (data) => {

          this.dashboard = data;

          this.dangTai = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy dữ liệu Dashboard:',
            error
          );

          this.dangTai = false;

          this.cdr.detectChanges();
        }

      });
  }
}