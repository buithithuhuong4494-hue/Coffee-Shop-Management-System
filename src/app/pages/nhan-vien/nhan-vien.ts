import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  NhanVienService
} from '../../core/services/nhan-vien.service';

import {
  NhanVien,
  NhanVienCreate,
  NhanVienUpdate
} from '../../core/models/nhan-vien.model';

import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-nhan-vien',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './nhan-vien.html',
  styleUrl: './nhan-vien.css'
})
export class NhanVienComponent implements OnInit {

  danhSachNhanVien: NhanVien[] = [];

  tuKhoaTimKiem: string = '';
  nhanVienDangMoId: number | null = null;

  toggleChiTietNhanVien(id: number): void {
    this.nhanVienDangMoId =
      this.nhanVienDangMoId === id ? null : id;
  }

  nhanVienMoi: NhanVienCreate = {
    hoTen: '',
    ngaySinh: '',
    gioiTinh: '',
    soDienThoai: '',
    email: '',
    chucVu: '',
    trangThaiLamViec: true
  };


  nhanVienDangSua: NhanVien | null = null;


  duLieuSua: NhanVienUpdate = {
    hoTen: '',
    ngaySinh: '',
    gioiTinh: '',
    soDienThoai: '',
    email: '',
    chucVu: '',
    trangThaiLamViec: true
  };


  constructor(
    private nhanVienService: NhanVienService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }


  ngOnInit(): void {
    this.loadNhanVien();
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


  themNhanVien(): void {

    if (!this.nhanVienMoi.hoTen.trim()) {

      this.toastService.warning(
        'Vui lòng nhập họ tên nhân viên!'
      );
      return;
    }


    if (!this.nhanVienMoi.ngaySinh) {

      this.toastService.warning(
        'Vui lòng chọn ngày sinh!'
      );

      return;
    }


    if (!this.nhanVienMoi.gioiTinh) {

      this.toastService.warning(
        'Vui lòng chọn giới tính!'
      );

      return;
    }


    if (!this.nhanVienMoi.chucVu) {

      this.toastService.warning(
        'Vui lòng chọn chức vụ!'
      );

      return;
    }


    this.nhanVienService
      .create(this.nhanVienMoi)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Thêm nhân viên thành công!'
          );


          this.nhanVienMoi = {
            hoTen: '',
            ngaySinh: '',
            gioiTinh: '',
            soDienThoai: '',
            email: '',
            chucVu: '',
            trangThaiLamViec: true
          };


          this.loadNhanVien();
        },

        error: (error) => {

          console.error(
            'Lỗi thêm nhân viên:',
            error
          );


          this.toastService.error(
            error?.error?.message ||
            'Không thể thêm nhân viên!'
          );

        }

      });
  }


  chonSua(nv: NhanVien): void {

    this.nhanVienDangSua = nv;


    this.duLieuSua = {
      hoTen: nv.hoTen,
      ngaySinh: nv.ngaySinh ?? '',
      gioiTinh: nv.gioiTinh ?? '',
      soDienThoai: nv.soDienThoai ?? '',
      email: nv.email ?? '',
      chucVu: nv.chucVu ?? '',
      trangThaiLamViec:
        nv.trangThaiLamViec
    };


    this.cdr.detectChanges();


    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }


  capNhatNhanVien(): void {

    if (!this.nhanVienDangSua) {
      return;
    }


    if (!this.duLieuSua.hoTen.trim()) {

      this.toastService.warning(
        'Vui lòng nhập họ tên nhân viên!'
      );

      return;
    }


    if (!this.duLieuSua.ngaySinh) {

      this.toastService.warning(
        'Vui lòng chọn ngày sinh!'
      );

      return;
    }


    if (!this.duLieuSua.gioiTinh) {

      this.toastService.warning(
        'Vui lòng chọn giới tính!'
      );

      return;
    }


    if (!this.duLieuSua.chucVu) {

      this.toastService.warning(
        'Vui lòng chọn chức vụ!'
      );

      return;
    }


    this.nhanVienService
      .update(
        this.nhanVienDangSua.id,
        this.duLieuSua
      )
      .subscribe({

        next: () => {

          this.toastService.success(
            'Cập nhật nhân viên thành công!'
          );


          this.nhanVienDangSua = null;


          this.loadNhanVien();
        },

        error: (error) => {

          console.error(
            'Lỗi cập nhật nhân viên:',
            error
          );


          this.toastService.error(
            error?.error?.message ||
            'Không thể cập nhật nhân viên!'
          );

        }

      });
  }


  huySua(): void {

    this.nhanVienDangSua = null;

    this.cdr.detectChanges();
  }


  get danhSachNhanVienHienThi():
    NhanVien[] {

    const tuKhoa =
      this.tuKhoaTimKiem
        .trim()
        .toLowerCase();


    if (!tuKhoa) {
      return this.danhSachNhanVien;
    }


    return this.danhSachNhanVien.filter(
      nv =>
        nv.maNhanVien
          .toLowerCase()
          .includes(tuKhoa)
        ||
        nv.hoTen
          .toLowerCase()
          .includes(tuKhoa)
    );
  }


  get khongTimThayNhanVien():
    boolean {

    return (
      this.tuKhoaTimKiem.trim().length > 0
      &&
      this.danhSachNhanVienHienThi.length === 0
    );
  }

}