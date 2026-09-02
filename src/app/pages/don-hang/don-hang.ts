import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NhanVienService } from '../../core/services/nhan-vien.service';
import { ThucUongService } from '../../core/services/thuc-uong.service';
import { DonHangService } from '../../core/services/don-hang.service';
import { DanhMucThucUongService } from '../../core/services/danh-muc-thuc-uong.service';
import { ToastService } from '../../core/services/toast.service';

import { DanhMucThucUong } from '../../core/models/danh-muc-thuc-uong.model';
import { NhanVien } from '../../core/models/nhan-vien.model';
import { ThucUong } from '../../core/models/thuc-uong.model';

import {
  ChiTietDonHangCreate,
  DonHangCreate
} from '../../core/models/don-hang.model';

@Component({
  selector: 'app-don-hang',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './don-hang.html',
  styleUrl: './don-hang.css'
})
export class DonHangComponent implements OnInit {

  danhSachNhanVien: NhanVien[] = [];
  danhSachThucUong: ThucUong[] = [];
  danhSachDanhMuc: DanhMucThucUong[] = [];
  danhSachDonHang: any[] = [];
  danhMucDangChon: number = 0;
  nhanVienId: number = 0;
  thucUongDangChon: ThucUong | null = null;
  tuKhoa: string = '';
  tuKhoaDonHang: string = '';
  trangThaiDonHang: string = '';
  nhanVienLocId: number = 0;
  dangTaiDonHang: boolean = false;
  loiTaiDonHang: string = '';

  chiTietMoi: ChiTietDonHangCreate = {
    thucUongId: 0,
    size: 'M',
    soLuong: 1
  };

  danhSachChiTiet: ChiTietDonHangCreate[] = [];

  constructor(
    private nhanVienService: NhanVienService,
    private thucUongService: ThucUongService,
    private danhMucService: DanhMucThucUongService,
    private donHangService: DonHangService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    this.loadNhanVien();
    this.loadThucUong();
    this.loadDonHang();
    this.loadDanhMuc();
  }

  chonDanhMuc(id: number): void {
    this.danhMucDangChon = id;
  }

  // ==========================
  // LOAD DATA
  // ==========================

  loadDanhMuc(): void {
    this.danhMucService.getAll().subscribe({
      next: (data) => {
        this.danhSachDanhMuc = data.filter(
          dm => dm.trangThai === true
        );

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(
          'Lỗi lấy danh sách danh mục:',
          error
        );
      }
    });
  }

  loadNhanVien(): void {
    this.nhanVienService.getAll().subscribe({
      next: (data) => {
        this.danhSachNhanVien = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(
          'Lỗi lấy danh sách nhân viên:',
          error
        );
      }
    });
  }

  loadThucUong(): void {
    this.thucUongService.getAll().subscribe({
      next: (data) => {
        this.danhSachThucUong = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(
          'Lỗi lấy danh sách thức uống:',
          error
        );
      }
    });
  }

  loadDonHang(): void {

    this.dangTaiDonHang = true;
    this.loiTaiDonHang = '';

    this.donHangService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachDonHang = data;

          this.dangTaiDonHang = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách đơn hàng:',
            error
          );

          this.dangTaiDonHang = false;

          if (error.status !== 401) {
            this.loiTaiDonHang =
              'Không thể tải danh sách đơn hàng. Vui lòng thử lại.';
          }

          this.cdr.detectChanges();
        }

      });
  }



  // ==========================
  // DANH SÁCH LỌC
  // ==========================



  get danhSachNhanVienDangLamViec(): NhanVien[] {
    return this.danhSachNhanVien.filter(
      nv => nv.trangThaiLamViec === true
    );
  }

  get danhSachThucUongDangBan(): ThucUong[] {
    const keyword = this.tuKhoa
      .trim()
      .toLowerCase();

    return this.danhSachThucUong.filter(tu => {

      const dangBan =
        tu.trangThai === true;

      const dungTuKhoa =
        !keyword ||
        tu.tenThucUong
          .toLowerCase()
          .includes(keyword);

      const dungDanhMuc =
        this.danhMucDangChon === 0 ||
        tu.danhMucThucUongId === this.danhMucDangChon;

      return (
        dangBan &&
        dungTuKhoa &&
        dungDanhMuc
      );
    });
  }

  get danhSachDonHangDaLoc(): any[] {
    const tuKhoa = this.tuKhoaDonHang
      .trim()
      .toLowerCase();

    return this.danhSachDonHang.filter(dh => {

      const khopTuKhoa =
        !tuKhoa ||
        dh.id?.toString().includes(tuKhoa) ||
        dh.nhanVien?.maNhanVien
          ?.toLowerCase()
          .includes(tuKhoa) ||
        dh.nhanVien?.hoTen
          ?.toLowerCase()
          .includes(tuKhoa);

      const khopTrangThai =
        !this.trangThaiDonHang ||
        dh.trangThai === this.trangThaiDonHang;

      const khopNhanVien =
        this.nhanVienLocId === 0 ||
        dh.nhanVienId === this.nhanVienLocId;

      return (
        khopTuKhoa &&
        khopTrangThai &&
        khopNhanVien
      );
    });
  }

  // ==========================
  // THỨC UỐNG
  // ==========================

  layThucUong(id: number): ThucUong | undefined {
    return this.danhSachThucUong.find(
      tu => tu.id === id
    );
  }

  layTenThucUong(id: number): string {
    return this.layThucUong(id)?.tenThucUong ?? '';
  }

  layDonGia(
    ct: ChiTietDonHangCreate
  ): number {

    const thucUong =
      this.layThucUong(ct.thucUongId);

    if (!thucUong) {
      return 0;
    }

    return ct.size === 'L'
      ? thucUong.giaSizeL
      : thucUong.giaSizeM;
  }

  tinhThanhTien(
    ct: ChiTietDonHangCreate
  ): number {

    return this.layDonGia(ct) * ct.soLuong;
  }


  // ==========================
  // TỔNG TIỀN
  // ==========================

  get tongTienTamTinh(): number {
    return this.danhSachChiTiet.reduce(
      (tong, ct) =>
        tong + this.tinhThanhTien(ct),
      0
    );
  }

  get tongSoLuong(): number {
    return this.danhSachChiTiet.reduce(
      (tong, ct) =>
        tong + ct.soLuong,
      0
    );
  }


  chonThucUong(thucUong: ThucUong): void {
    this.thucUongDangChon = thucUong;
  }

  dongChonSize(): void {
    this.thucUongDangChon = null;
  }

  themThucUongTheoSize(size: 'M' | 'L'): void {

    if (!this.thucUongDangChon) {
      return;
    }

    const thucUong = this.thucUongDangChon;

    const chiTietDaCo = this.danhSachChiTiet.find(
      ct =>
        ct.thucUongId === thucUong.id &&
        ct.size === size
    );

    if (chiTietDaCo) {
      chiTietDaCo.soLuong++;
    }
    else {
      this.danhSachChiTiet.push({
        thucUongId: thucUong.id,
        size: size,
        soLuong: 1
      });
    }

    this.thucUongDangChon = null;
  }

  // ==========================
  // TĂNG GIẢM SỐ LƯỢNG
  // ==========================

  tangSoLuong(
    ct: ChiTietDonHangCreate
  ): void {

    ct.soLuong++;
  }

  giamSoLuong(
    ct: ChiTietDonHangCreate
  ): void {

    if (ct.soLuong > 1) {
      ct.soLuong--;
    }
  }


  // ==========================
  // GIỮ HÀM CŨ
  // ==========================

  themChiTiet(): void {

    if (this.chiTietMoi.thucUongId === 0) {
      this.toastService.warning(
        'Vui lòng chọn thức uống!'
      ); return;
    }

    if (this.chiTietMoi.soLuong <= 0) {
      this.toastService.warning(
        'Số lượng phải lớn hơn 0!'
      );
      return;
    }

    const thucUong =
      this.layThucUong(
        this.chiTietMoi.thucUongId
      );

    if (!thucUong || !thucUong.trangThai) {
      this.toastService.warning(
        'Thức uống không tồn tại hoặc đã ngừng bán!'
      );
      return;
    }

    const daTonTai =
      this.danhSachChiTiet.some(
        ct =>
          ct.thucUongId ===
          this.chiTietMoi.thucUongId &&
          ct.size ===
          this.chiTietMoi.size
      );

    if (daTonTai) {
      this.toastService.warning(
        'Thức uống không tồn tại hoặc đã ngừng bán!'
      );
      return;
    }

    this.danhSachChiTiet.push({
      ...this.chiTietMoi
    });

    this.chiTietMoi = {
      thucUongId: 0,
      size: 'M',
      soLuong: 1
    };
  }


  xoaChiTiet(index: number): void {
    this.danhSachChiTiet.splice(
      index,
      1
    );
  }


  // ==========================
  // TẠO ĐƠN
  // ==========================

  taoDonHang(): void {

    if (this.nhanVienId === 0) {
      this.toastService.warning(
        'Vui lòng chọn nhân viên!'
      );
      return;
    }

    if (this.danhSachChiTiet.length === 0) {
      this.toastService.warning(
        'Đơn hàng phải có ít nhất một thức uống!'
      );
      return;
    }

    const data: DonHangCreate = {
      nhanVienId: this.nhanVienId,
      chiTiet: this.danhSachChiTiet
    };

    this.donHangService
      .create(data)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Tạo đơn hàng thành công!'
          );

          this.nhanVienId = 0;

          this.danhSachChiTiet = [];

          this.chiTietMoi = {
            thucUongId: 0,
            size: 'M',
            soLuong: 1
          };

          this.loadDonHang();

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi tạo đơn hàng:',
            error
          );

          this.toastService.error(
            error?.error?.message ||
            'Không thể tạo đơn hàng!'
          );
        }
      });
  }

  get khongCoDonHang(): boolean {

    return (
      !this.dangTaiDonHang &&
      !this.loiTaiDonHang &&
      this.danhSachDonHang.length === 0
    );
  }


  get khongCoKetQuaDonHang(): boolean {

    return (
      !this.dangTaiDonHang &&
      !this.loiTaiDonHang &&
      this.danhSachDonHang.length > 0 &&
      this.danhSachDonHangDaLoc.length === 0
    );
  }

}