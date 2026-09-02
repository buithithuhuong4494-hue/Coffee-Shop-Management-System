import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DonHangService } from '../../core/services/don-hang.service';
import { HoaDonService } from '../../core/services/hoa-don.service';
import { ToastService } from '../../core/services/toast.service';
import { DonHang } from '../../core/models/don-hang.model';
import { HoaDon } from '../../core/models/hoa-don.model';

@Component({
  selector: 'app-hoa-don',
  imports: [CommonModule, FormsModule],
  templateUrl: './hoa-don.html',
  styleUrl: './hoa-don.css'
})
export class HoaDonComponent implements OnInit {

  danhSachDonHang: any[] = [];
  danhSachHoaDon: HoaDon[] = [];
  dangThanhToan: boolean = false;
  donHangId: number = 0;
  phuongThucThanhToan: string = '';
  tuKhoaTimKiem: string = '';
  phuongThucLoc: string = '';
  ngayLoc: string = '';
  hoaDonDangXem: any | null = null;
  dangTaiHoaDon: boolean = false;
  loiTaiHoaDon: string = '';

  constructor(
    private donHangService: DonHangService,
    private hoaDonService: HoaDonService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    this.loadDonHang();
    this.loadHoaDon();
  }

  loadDonHang(): void {
    this.donHangService.getAll().subscribe({
      next: (data) => {
        this.danhSachDonHang = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Lỗi lấy danh sách đơn hàng:', error);
      }
    });
  }

  loadHoaDon(): void {

    this.dangTaiHoaDon = true;
    this.loiTaiHoaDon = '';

    this.hoaDonService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachHoaDon = data;

          this.dangTaiHoaDon = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách hóa đơn:',
            error
          );

          this.dangTaiHoaDon = false;

          if (error.status !== 401) {
            this.loiTaiHoaDon =
              'Không thể tải danh sách hóa đơn. Vui lòng thử lại.';
          }

          this.cdr.detectChanges();
        }

      });
  }

  get danhSachDonHangChuaThanhToan(): any[] {
    return this.danhSachDonHang.filter(
      dh => dh.trangThai !== 'Đã thanh toán'
    );
  }

  layDonHang(id: number): any | undefined {
    return this.danhSachDonHang.find(
      dh => dh.id === id
    );
  }

  thanhToan(): void {
    if (!this.donHangId) {
      this.toastService.warning(
        'Vui lòng chọn đơn hàng!'
      );

      return;
    }

    if (!this.phuongThucThanhToan) {
      this.toastService.warning(
        'Vui lòng chọn phương thức thanh toán!'
      );

      return;
    }

    this.dangThanhToan = true;

    this.hoaDonService
      .thanhToan(
        this.donHangId,
        {
          phuongThucThanhToan: this.phuongThucThanhToan
        }
      )
      .subscribe({
        next: () => {
          this.dangThanhToan = false;
          this.toastService.success(
            'Thanh toán thành công!'
          );
          // Load lại dữ liệu sau khi thanh toán
          this.loadDonHang();
          this.loadHoaDon();

          // Reset form
          this.donHangId = 0;
          this.phuongThucThanhToan = '';

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error(
            'Lỗi thanh toán:',
            error
          );

          this.dangThanhToan = false;

          this.toastService.error(
            error?.error?.message ||
            'Không thể thanh toán đơn hàng!'
          );

          this.cdr.detectChanges();
        }
      });
  }

  xemChiTiet(id: number): void {
    this.hoaDonService.getById(id).subscribe({
      next: (data) => {
        this.hoaDonDangXem = data;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(
          'Lỗi khi lấy chi tiết hóa đơn:',
          err
        );

        this.toastService.error(
          'Không thể tải chi tiết hóa đơn!'
        );
      }
    });
  }

  dongChiTiet(): void {
    this.hoaDonDangXem = null;
    this.cdr.detectChanges();
  }

  inHoaDon(): void {
    const noiDungHoaDon =
      document.querySelector('.invoice-detail');

    if (!noiDungHoaDon) {
      this.toastService.warning(
        'Không tìm thấy nội dung hóa đơn để in!'
      );

      return;
    }
    const cuaSoIn = window.open(
      '',
      '_blank',
      'width=420,height=750'
    );

    if (!cuaSoIn) {
      this.toastService.warning(
        'Không thể mở cửa sổ in. Vui lòng kiểm tra chặn pop-up của trình duyệt!'
      );

      return;
    }

    const duongDanCss =
      `${window.location.origin}/styles/hoa-don-print.css`;

    cuaSoIn.document.write(`
    <!DOCTYPE html>

    <html lang="vi">

      <head>
        <meta charset="UTF-8">

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        >

        <title>Hóa đơn thanh toán</title>

        <link
          rel="stylesheet"
          href="${duongDanCss}"
        >
      </head>

      <body>

        <main class="receipt">

          <div class="receipt-brand">
            <h1>COFFEE SHOP</h1>
            <p>HÓA ĐƠN THANH TOÁN</p>
          </div>

          ${noiDungHoaDon.outerHTML}

          <div class="receipt-footer">

            <strong>
              Cảm ơn Quý khách!
            </strong>

            <div>
              Hẹn gặp lại Quý khách.
            </div>

          </div>

        </main>

        <div class="print-actions">

          <button onclick="window.print()">
            In hóa đơn
          </button>

        </div>

      </body>

    </html>
  `);

    cuaSoIn.document.close();
  }

  get danhSachHoaDonDaLoc(): HoaDon[] {
    return this.danhSachHoaDon.filter(hd => {

      // Tìm theo mã hóa đơn hoặc mã đơn hàng
      const tuKhoa = this.tuKhoaTimKiem
        .trim()
        .toLowerCase();

      const khopTuKhoa =
        !tuKhoa ||
        hd.id.toString().includes(tuKhoa) ||
        hd.donHangId.toString().includes(tuKhoa);

      // Lọc phương thức thanh toán
      const khopPhuongThuc =
        !this.phuongThucLoc ||
        hd.phuongThucThanhToan === this.phuongThucLoc;

      // Lọc ngày thanh toán
      const ngayThanhToan =
        hd.ngayGioThanhToan
          ? hd.ngayGioThanhToan.substring(0, 10)
          : '';

      const khopNgay =
        !this.ngayLoc ||
        ngayThanhToan === this.ngayLoc;

      return (
        khopTuKhoa &&
        khopPhuongThuc &&
        khopNgay
      );
    });
  }

  get khongCoHoaDon(): boolean {

    return (
      !this.dangTaiHoaDon &&
      !this.loiTaiHoaDon &&
      this.danhSachHoaDon.length === 0
    );
  }


  get khongCoKetQuaHoaDon(): boolean {

    return (
      !this.dangTaiHoaDon &&
      !this.loiTaiHoaDon &&
      this.danhSachHoaDon.length > 0 &&
      this.danhSachHoaDonDaLoc.length === 0
    );
  }

}