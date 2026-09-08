import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import {
  ThucUongService
} from '../../core/services/thuc-uong.service';
import {
  DanhMucThucUongService
} from '../../core/services/danh-muc-thuc-uong.service';

import {
  ThucUong,
  ThucUongCreate,
  ThucUongUpdate
} from '../../core/models/thuc-uong.model';

import {
  DanhMucThucUong
} from '../../core/models/danh-muc-thuc-uong.model';


@Component({
  selector: 'app-thuc-uong',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './thuc-uong.html',
  styleUrl: './thuc-uong.css'
})
export class ThucUongComponent implements OnInit {

  danhSachThucUong: ThucUong[] = [];

  danhSachDanhMuc: DanhMucThucUong[] = [];

  tuKhoaTimKiem: string = '';


  thucUongMoi: ThucUongCreate = {
    tenThucUong: '',
    giaSizeM: 0,
    giaSizeL: 0,
    hinhAnh: '',
    trangThai: true,
    danhMucThucUongId: 0
  };


  thucUongDangSua: ThucUong | null = null;
  danhMucDangChon: number = 0;


  duLieuSua: ThucUongUpdate = {
    tenThucUong: '',
    giaSizeM: 0,
    giaSizeL: 0,
    hinhAnh: '',
    trangThai: true,
    danhMucThucUongId: 0
  };


  constructor(
    private thucUongService: ThucUongService,
    private danhMucService: DanhMucThucUongService,
    private cdr: ChangeDetectorRef,
    public authService: AuthService,
    private toastService: ToastService
  ) { }


  ngOnInit(): void {
    this.loadThucUong();
    this.loadDanhMuc();
  }

  chonDanhMuc(id: number): void {
    this.danhMucDangChon = id;
  }

  loadThucUong(): void {
    this.thucUongService
      .getAll()
      .subscribe({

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


  loadDanhMuc(): void {
    this.danhMucService
      .getAll()
      .subscribe({

        next: (data) => {
          this.danhSachDanhMuc = data;

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error(
            'Lỗi lấy danh mục:',
            error
          );
        }

      });
  }


  themThucUong(): void {

    if (
      !this.thucUongMoi.tenThucUong.trim()
    ) {
      this.toastService.warning(
        'Vui lòng nhập tên thức uống!'
      ); return;
    }


    if (
      this.thucUongMoi.danhMucThucUongId === 0
    ) {
      this.toastService.warning(
        'Vui lòng chọn danh mục!'
      ); return;
    }


    if (
      this.thucUongMoi.giaSizeM <= 0 ||
      this.thucUongMoi.giaSizeL <= 0
    ) {
      this.toastService.warning(
        'Giá thức uống phải lớn hơn 0!'
      ); return;
    }


    this.thucUongService
      .create(this.thucUongMoi)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Thêm thức uống thành công!'
          );


          this.thucUongMoi = {
            tenThucUong: '',
            giaSizeM: 0,
            giaSizeL: 0,
            hinhAnh: '',
            trangThai: true,
            danhMucThucUongId: 0
          };


          this.loadThucUong();
        },

        error: (error) => {

          this.toastService.error(
            error?.error?.message ||
            'Không thể thêm thức uống!'
          );

          this.toastService.error(
            'Không thể thêm thức uống!'
          );

        }

      });
  }


  chonSua(tu: ThucUong): void {

    this.thucUongDangSua = tu;


    this.duLieuSua = {
      tenThucUong: tu.tenThucUong,
      giaSizeM: tu.giaSizeM,
      giaSizeL: tu.giaSizeL,
      hinhAnh: tu.hinhAnh ?? '',
      trangThai: tu.trangThai,
      danhMucThucUongId:
        tu.danhMucThucUongId
    };


    this.cdr.detectChanges();


    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }


  capNhatThucUong(): void {

    if (!this.thucUongDangSua) {
      return;
    }


    if (
      !this.duLieuSua.tenThucUong.trim()
    ) {
      this.toastService.warning(
        'Vui lòng nhập tên thức uống!'
      );
      return;
    }


    if (
      this.duLieuSua.giaSizeM <= 0 ||
      this.duLieuSua.giaSizeL <= 0
    ) {
      this.toastService.warning(
        'Giá thức uống phải lớn hơn 0!'
      );
      return;
    }


    this.thucUongService
      .update(
        this.thucUongDangSua.id,
        this.duLieuSua
      )
      .subscribe({

        next: () => {

          this.toastService.success(
            'Cập nhật thức uống thành công!'
          );

          this.thucUongDangSua = null;


          this.loadThucUong();
        },

        error: (error) => {

          console.error(
            'Lỗi cập nhật thức uống:',
            error
          );

          this.toastService.error(
            error?.error?.message ||
            'Không thể cập nhật thức uống!'
          );

        }

      });
  }


  huySua(): void {

    this.thucUongDangSua = null;

    this.cdr.detectChanges();
  }


  layTenDanhMuc(
    id: number
  ): string {

    const danhMuc =
      this.danhSachDanhMuc.find(
        dm => dm.id === id
      );


    return danhMuc
      ? danhMuc.tenDanhMuc
      : 'Không xác định';
  }


  get danhSachThucUongHienThi(): ThucUong[] {
    const tuKhoa = this.tuKhoaTimKiem
      .trim()
      .toLowerCase();

    return this.danhSachThucUong.filter(tu => {
      const dungTuKhoa =
        !tuKhoa ||
        tu.tenThucUong
          .toLowerCase()
          .includes(tuKhoa);

      const dungDanhMuc =
        this.danhMucDangChon === 0 ||
        tu.danhMucThucUongId === this.danhMucDangChon;

      return dungTuKhoa && dungDanhMuc;
    });
  }


  get khongTimThayThucUong():
    boolean {

    return (
      this.tuKhoaTimKiem
        .trim()
        .length > 0
      &&
      this.danhSachThucUongHienThi
        .length === 0
    );
  }

}