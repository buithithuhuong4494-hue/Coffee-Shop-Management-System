import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ToastService
} from '../../core/services/toast.service';

import {
  NhanVienService
} from '../../core/services/nhan-vien.service';

import {
  NguyenLieuService
} from '../../core/services/nguyen-lieu.service';

import {
  PhieuNhapService
} from '../../core/services/phieu-nhap.service';

import {
  NhanVien
} from '../../core/models/nhan-vien.model';

import {
  NguyenLieu
} from '../../core/models/nguyen-lieu.model';

import {
  ChiTietPhieuNhapCreate
} from '../../core/models/phieu-nhap.model';


@Component({
  selector: 'app-phieu-nhap',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './phieu-nhap.html',
  styleUrl: './phieu-nhap.css'
})
export class PhieuNhapComponent implements OnInit {

  danhSachNhanVien: NhanVien[] = [];

  danhSachNguyenLieu: NguyenLieu[] = [];

  danhSachPhieuNhap: any[] = [];
  tuKhoaPhieuNhap: string = '';
  nhanVienLocId: number = 0;
  ngayNhapLoc: string = '';
  phieuNhapDangXem: any = null;
  dangTaiPhieuNhap: boolean = false;
  loiTaiPhieuNhap: string = '';
  nhanVienId: number = 0;
  ghiChu: string = '';

  chiTietMoi: ChiTietPhieuNhapCreate = {
    nguyenLieuId: 0,
    soLuong: 0,
    donGia: 0
  };

  danhSachChiTiet:
    ChiTietPhieuNhapCreate[] = [];


  constructor(
    private nhanVienService: NhanVienService,
    private nguyenLieuService: NguyenLieuService,
    private phieuNhapService: PhieuNhapService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }


  ngOnInit(): void {
    this.loadNhanVien();
    this.loadNguyenLieu();
    this.loadPhieuNhap();
  }


  loadNhanVien(): void {

    this.nhanVienService
      .getAll()
      .subscribe({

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


  loadNguyenLieu(): void {

    this.nguyenLieuService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachNguyenLieu = data;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách nguyên liệu:',
            error
          );

        }

      });
  }


  loadPhieuNhap(): void {

    this.dangTaiPhieuNhap = true;
    this.loiTaiPhieuNhap = '';

    this.phieuNhapService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachPhieuNhap = data;

          this.dangTaiPhieuNhap = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách phiếu nhập:',
            error
          );

          this.dangTaiPhieuNhap = false;

          if (error.status !== 401) {
            this.loiTaiPhieuNhap =
              'Không thể tải danh sách phiếu nhập. Vui lòng thử lại.';
          }

          this.cdr.detectChanges();
        }

      });
  }


  layTenNguyenLieu(
    id: number
  ): string {

    const nguyenLieu =
      this.danhSachNguyenLieu.find(
        nl => nl.id === id
      );


    return nguyenLieu
      ? nguyenLieu.tenNguyenLieu
      : 'Không xác định';
  }


  tinhThanhTien(
    chiTiet: ChiTietPhieuNhapCreate
  ): number {

    return (
      chiTiet.soLuong *
      chiTiet.donGia
    );
  }


  get tongTien(): number {

    return this.danhSachChiTiet.reduce(
      (tong, ct) =>
        tong + this.tinhThanhTien(ct),
      0
    );
  }


  themChiTiet(): void {

    if (
      this.chiTietMoi.nguyenLieuId === 0
    ) {

      this.toastService.warning(
        'Vui lòng chọn nguyên liệu!'
      );

      return;
    }


    if (
      this.chiTietMoi.soLuong <= 0
    ) {

      this.toastService.warning(
        'Số lượng phải lớn hơn 0!'
      );

      return;
    }


    if (
      this.chiTietMoi.donGia <= 0
    ) {

      this.toastService.warning(
        'Đơn giá phải lớn hơn 0!'
      );

      return;
    }


    const daTonTai =
      this.danhSachChiTiet.some(
        ct =>
          ct.nguyenLieuId ===
          this.chiTietMoi.nguyenLieuId
      );


    if (daTonTai) {

      this.toastService.warning(
        'Nguyên liệu này đã có trong phiếu!'
      );

      return;
    }


    this.danhSachChiTiet.push({
      ...this.chiTietMoi
    });


    this.chiTietMoi = {
      nguyenLieuId: 0,
      soLuong: 0,
      donGia: 0
    };


    this.cdr.detectChanges();
  }


  xoaChiTiet(index: number): void {

    this.danhSachChiTiet.splice(
      index,
      1
    );

    this.cdr.detectChanges();
  }


  get danhSachNhanVienDangLamViec():
    NhanVien[] {

    return this.danhSachNhanVien.filter(
      nv =>
        nv.trangThaiLamViec === true
    );
  }

  get danhSachPhieuNhapDaLoc(): any[] {

    const tuKhoa =
      this.tuKhoaPhieuNhap
        .trim()
        .toLowerCase();

    return this.danhSachPhieuNhap.filter(
      pn => {

        const khopTuKhoa =
          !tuKhoa ||
          pn.id?.toString().includes(tuKhoa) ||
          pn.nhanVien?.maNhanVien
            ?.toLowerCase()
            .includes(tuKhoa) ||
          pn.nhanVien?.hoTen
            ?.toLowerCase()
            .includes(tuKhoa);

        const khopNhanVien =
          this.nhanVienLocId === 0 ||
          pn.nhanVienId === this.nhanVienLocId;

        const ngayNhap =
          pn.ngayNhap
            ? new Date(pn.ngayNhap)
              .toISOString()
              .slice(0, 10)
            : '';

        const khopNgay =
          !this.ngayNhapLoc ||
          ngayNhap === this.ngayNhapLoc;

        return (
          khopTuKhoa &&
          khopNhanVien &&
          khopNgay
        );
      }
    );
  }

  xemChiTietPhieuNhap(phieuNhap: any): void {
    this.phieuNhapDangXem = phieuNhap;
    this.cdr.detectChanges();
  }


  dongChiTietPhieuNhap(): void {
    this.phieuNhapDangXem = null;
    this.cdr.detectChanges();
  }

  taoPhieuNhap(): void {

    if (this.nhanVienId === 0) {

      this.toastService.warning(
        'Vui lòng chọn nhân viên!'
      );

      return;
    }


    if (
      this.danhSachChiTiet.length === 0
    ) {

      this.toastService.warning(
        'Phiếu nhập phải có ít nhất một nguyên liệu!'
      );

      return;
    }


    const data = {

      nhanVienId:
        this.nhanVienId,

      ghiChu:
        this.ghiChu.trim() || null,

      chiTiet:
        this.danhSachChiTiet

    };


    this.phieuNhapService
      .create(data)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Tạo phiếu nhập thành công!'
          );


          this.nhanVienId = 0;

          this.ghiChu = '';

          this.danhSachChiTiet = [];


          this.chiTietMoi = {
            nguyenLieuId: 0,
            soLuong: 0,
            donGia: 0
          };


          this.loadNguyenLieu();

          this.loadPhieuNhap();


          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi tạo phiếu nhập:',
            error
          );


          const message =
            error?.error?.message ||
            'Không thể tạo phiếu nhập!';


          this.toastService.error(message);
        }

      });
  }

  get khongCoPhieuNhap(): boolean {

    return (
      !this.dangTaiPhieuNhap &&
      !this.loiTaiPhieuNhap &&
      this.danhSachPhieuNhap.length === 0
    );
  }

  get khongCoKetQuaPhieuNhap(): boolean {

    return (
      !this.dangTaiPhieuNhap &&
      !this.loiTaiPhieuNhap &&
      this.danhSachPhieuNhap.length > 0 &&
      this.danhSachPhieuNhapDaLoc.length === 0
    );
  }

}