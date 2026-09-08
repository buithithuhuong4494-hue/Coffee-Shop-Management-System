import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  DanhMucThucUongService
} from '../../core/services/danh-muc-thuc-uong.service';

import {
  DanhMucThucUong,
  DanhMucThucUongCreate,
  DanhMucThucUongUpdate
} from '../../core/models/danh-muc-thuc-uong.model';

import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-danh-muc-thuc-uong',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './danh-muc-thuc-uong.html',
  styleUrl: './danh-muc-thuc-uong.css'
})
export class DanhMucThucUongComponent implements OnInit {

  danhSachDanhMuc: DanhMucThucUong[] = [];


  danhMucMoi: DanhMucThucUongCreate = {
    tenDanhMuc: '',
    trangThai: true
  };


  danhMucDangSua: DanhMucThucUong | null = null;


  duLieuSua: DanhMucThucUongUpdate = {
    tenDanhMuc: '',
    trangThai: true
  };


  constructor(
    private danhMucService: DanhMucThucUongService,
    private cdr: ChangeDetectorRef,
    public authService: AuthService,
    private toastService: ToastService
  ) { }


  ngOnInit(): void {
    this.loadDanhMuc();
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


  themDanhMuc(): void {

    if (!this.danhMucMoi.tenDanhMuc.trim()) {

      this.toastService.warning(
        'Vui lòng nhập tên danh mục!'
      );
      return;
    }


    this.danhMucService
      .create(this.danhMucMoi)
      .subscribe({

        next: () => {

          this.toastService.success(
            'Thêm danh mục thành công!'
          );

          this.danhMucMoi = {
            tenDanhMuc: '',
            trangThai: true
          };


          this.loadDanhMuc();
        },

        error: (error) => {

          console.error(
            'Lỗi thêm danh mục:',
            error
          );

          this.toastService.error(
            error?.error?.message ||
            'Không thể thêm danh mục!'
          );
        }

      });
  }


  chonSua(dm: DanhMucThucUong): void {

    this.danhMucDangSua = dm;


    this.duLieuSua = {
      tenDanhMuc: dm.tenDanhMuc,
      trangThai: dm.trangThai
    };


    this.cdr.detectChanges();


    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }


  capNhatDanhMuc(): void {

    if (!this.danhMucDangSua) {
      return;
    }


    if (!this.duLieuSua.tenDanhMuc.trim()) {

      this.toastService.warning(
        'Vui lòng nhập tên danh mục!'
      );
      return;
    }


    this.danhMucService
      .update(
        this.danhMucDangSua.id,
        this.duLieuSua
      )
      .subscribe({

        next: () => {

          this.toastService.success(
            'Cập nhật danh mục thành công!'
          );


          this.danhMucDangSua = null;


          this.loadDanhMuc();
        },

        error: (error) => {

          console.error(
            'Lỗi cập nhật danh mục:',
            error
          );

          this.toastService.error(
            error?.error?.message ||
            'Không thể cập nhật danh mục!'
          );

        }

      });
  }


  huySua(): void {

    this.danhMucDangSua = null;

    this.cdr.detectChanges();
  }

}