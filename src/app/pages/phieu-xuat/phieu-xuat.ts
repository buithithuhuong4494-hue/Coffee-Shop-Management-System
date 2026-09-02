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
import { NhanVienService } from '../../core/services/nhan-vien.service';
import { NguyenLieuService } from '../../core/services/nguyen-lieu.service';
import { PhieuXuatService } from '../../core/services/phieu-xuat.service';

import { NhanVien } from '../../core/models/nhan-vien.model';
import { NguyenLieu } from '../../core/models/nguyen-lieu.model';

import {
  ChiTietPhieuXuatCreate,
  PhieuXuatCreate
} from '../../core/models/phieu-xuat.model';

@Component({
  selector: 'app-phieu-xuat',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './phieu-xuat.html',
  styleUrl: './phieu-xuat.css'
})
export class PhieuXuatComponent implements OnInit {

  danhSachNhanVien: NhanVien[] = [];
  danhSachNguyenLieu: NguyenLieu[] = [];
  danhSachPhieuXuat: any[] = [];
  phieuXuatDangXem: any = null;
  dangTaiPhieuXuat: boolean = false;
  loiTaiPhieuXuat: string = '';
  nhanVienId = 0;
  lyDoXuat: string = '';
  ghiChu: string = '';

  tuKhoaPhieuXuat: string = '';
  nhanVienLocId: number = 0;
  ngayXuatLoc: string = '';

  chiTietMoi: ChiTietPhieuXuatCreate = {
    nguyenLieuId: 0,
    soLuong: 0
  };

  danhSachChiTiet: ChiTietPhieuXuatCreate[] = [];

  constructor(
    private nhanVienService: NhanVienService,
    private nguyenLieuService: NguyenLieuService,
    private phieuXuatService: PhieuXuatService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    this.loadNhanVien();
    this.loadNguyenLieu();
    this.loadPhieuXuat();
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

  loadPhieuXuat(): void {

    this.dangTaiPhieuXuat = true;
    this.loiTaiPhieuXuat = '';

    this.phieuXuatService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachPhieuXuat = data;

          this.dangTaiPhieuXuat = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách phiếu xuất:',
            error
          );

          this.dangTaiPhieuXuat = false;

          if (error.status !== 401) {
            this.loiTaiPhieuXuat =
              'Không thể tải danh sách phiếu xuất. Vui lòng thử lại.';
          }

          this.cdr.detectChanges();
        }

      });
  }

  get danhSachNhanVienDangLamViec():
    NhanVien[] {

    return this.danhSachNhanVien.filter(
      nv =>
        nv.trangThaiLamViec === true
    );
  }

  get danhSachPhieuXuatDaLoc(): any[] {

    const tuKhoa =
      this.tuKhoaPhieuXuat
        .trim()
        .toLowerCase();

    return this.danhSachPhieuXuat.filter(
      px => {

        const khopTuKhoa =
          !tuKhoa ||
          px.id
            ?.toString()
            .includes(tuKhoa) ||
          px.nhanVien
            ?.maNhanVien
            ?.toLowerCase()
            .includes(tuKhoa) ||
          px.nhanVien
            ?.hoTen
            ?.toLowerCase()
            .includes(tuKhoa);

        const khopNhanVien =
          this.nhanVienLocId === 0 ||
          px.nhanVienId ===
          this.nhanVienLocId;

        const ngayXuat =
          px.ngayXuat
            ? new Date(
              px.ngayXuat
            )
              .toISOString()
              .slice(0, 10)
            : '';

        const khopNgay =
          !this.ngayXuatLoc ||
          ngayXuat ===
          this.ngayXuatLoc;

        return (
          khopTuKhoa &&
          khopNhanVien &&
          khopNgay
        );
      }
    );
  }

  layNguyenLieu(
    id: number
  ): NguyenLieu | undefined {

    return this.danhSachNguyenLieu.find(
      nl => nl.id === id
    );
  }

  layTenNguyenLieu(
    id: number
  ): string {

    return (
      this.layNguyenLieu(id)
        ?.tenNguyenLieu ?? ''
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
        'Số lượng xuất phải lớn hơn 0!'
      );

      return;
    }

    const nguyenLieu =
      this.layNguyenLieu(
        this.chiTietMoi.nguyenLieuId
      );

    if (!nguyenLieu) {

      this.toastService.error(
        'Không tìm thấy nguyên liệu!'
      );

      return;
    }

    if (
      this.chiTietMoi.soLuong >
      nguyenLieu.soLuongTon
    ) {

      this.toastService.warning(
        `Nguyên liệu "${nguyenLieu.tenNguyenLieu}" chỉ còn ` +
        `${nguyenLieu.soLuongTon} ${nguyenLieu.donViTinh}.`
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
      soLuong: 0
    };

    this.cdr.detectChanges();
  }

  xoaChiTiet(
    index: number
  ): void {

    this.danhSachChiTiet.splice(
      index,
      1
    );

    this.cdr.detectChanges();
  }

  xemChiTietPhieuXuat(phieuXuat: any): void {
    this.phieuXuatDangXem = phieuXuat;
    this.cdr.detectChanges();
  }

  dongChiTietPhieuXuat(): void {
    this.phieuXuatDangXem = null;
    this.cdr.detectChanges();
  }

  taoPhieuXuat(): void {

    if (
      this.nhanVienId === 0
    ) {

      this.toastService.warning(
        'Nguyên liệu này đã có trong phiếu!'
      );

      return;
    }

    if (
      this.danhSachChiTiet.length === 0
    ) {

      this.toastService.warning(
        'Phiếu xuất phải có ít nhất một nguyên liệu!'
      );

      return;
    }

    const data:
      PhieuXuatCreate = {

      nhanVienId:
        this.nhanVienId,

      lyDoXuat:
        this.lyDoXuat.trim() ||
        null,

      ghiChu:
        this.ghiChu.trim() ||
        null,

      chiTiet:
        this.danhSachChiTiet
    };

    this.phieuXuatService
      .create(data)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Tạo phiếu xuất thành công!'
          );

          this.nhanVienId = 0;

          this.lyDoXuat = '';

          this.ghiChu = '';

          this.danhSachChiTiet = [];

          this.chiTietMoi = {
            nguyenLieuId: 0,
            soLuong: 0
          };

          this.loadNguyenLieu();

          this.loadPhieuXuat();

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi tạo phiếu xuất:',
            error
          );

          this.toastService.error(
            error?.error?.message ||
            'Không thể tạo phiếu xuất!'
          );
        }

      });
  }

  get khongCoPhieuXuat(): boolean {

    return (
      !this.dangTaiPhieuXuat &&
      !this.loiTaiPhieuXuat &&
      this.danhSachPhieuXuat.length === 0
    );
  }


  get khongCoKetQuaPhieuXuat(): boolean {

    return (
      !this.dangTaiPhieuXuat &&
      !this.loiTaiPhieuXuat &&
      this.danhSachPhieuXuat.length > 0 &&
      this.danhSachPhieuXuatDaLoc.length === 0
    );
  }

}