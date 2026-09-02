import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../core/services/toast.service';
import {
  NguyenLieuService
} from '../../core/services/nguyen-lieu.service';

import {
  NguyenLieu,
  NguyenLieuCreate,
  NguyenLieuUpdate
} from '../../core/models/nguyen-lieu.model';


@Component({
  selector: 'app-nguyen-lieu',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './nguyen-lieu.html',
  styleUrl: './nguyen-lieu.css'
})
export class NguyenLieuComponent implements OnInit {

  danhSachNguyenLieu: NguyenLieu[] = [];
  tuKhoaTimKiem: string = '';
  tuKhoaDangTim: string = '';
  nguongCanhBaoTon: number = 10;
  dangTaiDuLieu: boolean = false;
  loiTaiDuLieu: string = '';

  nguyenLieuMoi: NguyenLieuCreate = {
    tenNguyenLieu: '',
    donViTinh: '',
    trangThai: true
  };


  nguyenLieuDangSua: NguyenLieu | null = null;


  duLieuSua: NguyenLieuUpdate = {
    tenNguyenLieu: '',
    donViTinh: '',
    trangThai: true
  };


  constructor(
    private nguyenLieuService: NguyenLieuService,
    private cdr: ChangeDetectorRef,
    private toastService: ToastService
  ) { }


  ngOnInit(): void {
    this.loadNguyenLieu();
  }


  loadNguyenLieu(): void {

    this.dangTaiDuLieu = true;
    this.loiTaiDuLieu = '';

    this.nguyenLieuService
      .getAll()
      .subscribe({

        next: (data) => {

          this.danhSachNguyenLieu = data;

          this.dangTaiDuLieu = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Lỗi lấy danh sách nguyên liệu:',
            error
          );

          this.dangTaiDuLieu = false;

          if (error.status !== 401) {
            this.loiTaiDuLieu =
              'Không thể tải danh sách nguyên liệu. Vui lòng thử lại.';
          }

          this.cdr.detectChanges();
        }

      });
  }


  themNguyenLieu(): void {

    if (!this.nguyenLieuMoi.tenNguyenLieu.trim()) {

      this.toastService.warning(
        'Vui lòng nhập tên nguyên liệu!'
      );

      return;
    }


    if (!this.nguyenLieuMoi.donViTinh) {

      this.toastService.warning(
        'Vui lòng chọn đơn vị tính!'
      );

      return;
    }


    this.nguyenLieuService
      .create(this.nguyenLieuMoi)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Thêm nguyên liệu thành công!'
          );


          this.nguyenLieuMoi = {
            tenNguyenLieu: '',
            donViTinh: '',
            trangThai: true
          };


          this.loadNguyenLieu();
        },

        error: (error) => {

          console.error(
            'Lỗi thêm nguyên liệu:',
            error
          );

          this.toastService.error(
            'Không thể thêm nguyên liệu!'
          );

        }

      });
  }


  chonSua(nl: NguyenLieu): void {

    this.nguyenLieuDangSua = nl;


    this.duLieuSua = {
      tenNguyenLieu: nl.tenNguyenLieu,
      donViTinh: nl.donViTinh,
      trangThai: nl.trangThai
    };


    this.cdr.detectChanges();


    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }


  capNhatNguyenLieu(): void {

    if (!this.nguyenLieuDangSua) {
      return;
    }


    if (!this.duLieuSua.tenNguyenLieu.trim()) {

      this.toastService.success(
        'Cập nhật nguyên liệu thành công!'
      );
      return;
    }


    if (!this.duLieuSua.donViTinh) {

      this.toastService.warning(
        'Vui lòng chọn đơn vị tính!'
      );
      return;
    }


    this.nguyenLieuService
      .update(
        this.nguyenLieuDangSua.id,
        this.duLieuSua
      )
      .subscribe({

        next: () => {

          this.toastService.success(
            'Cập nhật nguyên liệu thành công!'
          );


          this.nguyenLieuDangSua = null;


          this.loadNguyenLieu();
        },

        error: (error) => {

          console.error(
            'Lỗi cập nhật nguyên liệu:',
            error
          );

          this.toastService.error(
            'Không thể cập nhật nguyên liệu!'
          );

        }

      });
  }


  huySua(): void {

    this.nguyenLieuDangSua = null;

    this.cdr.detectChanges();
  }


  timKiemNguyenLieu(): void {

    this.tuKhoaDangTim =
      this.tuKhoaTimKiem.trim();
  }


  hienThiTatCa(): void {

    this.tuKhoaTimKiem = '';
    this.tuKhoaDangTim = '';
  }


  get danhSachNguyenLieuHienThi():
    NguyenLieu[] {

    const tuKhoa =
      this.tuKhoaDangTim
        .trim()
        .toLowerCase();


    if (!tuKhoa) {
      return this.danhSachNguyenLieu;
    }


    return this.danhSachNguyenLieu.filter(
      nl =>
        nl.tenNguyenLieu
          .toLowerCase()
          .includes(tuKhoa)
    );
  }


  get khongTimThayNguyenLieu():
    boolean {

    return (
      this.tuKhoaDangTim.trim().length > 0
      &&
      this.danhSachNguyenLieuHienThi.length === 0
    );
  }

  get soNguyenLieuSapHet(): number {
    return this.danhSachNguyenLieu.filter(
      nl =>
        nl.trangThai &&
        nl.soLuongTon > 0 &&
        nl.soLuongTon <= this.nguongCanhBaoTon
    ).length;
  }


  get soNguyenLieuHetHang(): number {
    return this.danhSachNguyenLieu.filter(
      nl =>
        nl.trangThai &&
        nl.soLuongTon <= 0
    ).length;
  }


  laSapHet(nl: NguyenLieu): boolean {
    return (
      nl.trangThai &&
      nl.soLuongTon > 0 &&
      nl.soLuongTon <= this.nguongCanhBaoTon
    );
  }


  laHetHang(nl: NguyenLieu): boolean {
    return (
      nl.trangThai &&
      nl.soLuongTon <= 0
    );
  }


  layTinhTrangKho(nl: NguyenLieu): string {

    if (this.laHetHang(nl)) {
      return 'Hết hàng';
    }

    if (this.laSapHet(nl)) {
      return 'Sắp hết';
    }

    return 'Đủ hàng';
  }

  get khongCoDuLieuNguyenLieu(): boolean {

    return (
      !this.dangTaiDuLieu
      &&
      !this.loiTaiDuLieu
      &&
      this.danhSachNguyenLieu.length === 0
    );
  }

}