export interface NhanVien {
  id: number;
  maNhanVien: string;
  hoTen: string;
  ngaySinh?: string;
  gioiTinh?: string;
  soDienThoai?: string;
  email?: string;
  chucVu?: string;
  trangThaiLamViec: boolean;
}

export interface NhanVienCreate {
  hoTen: string;
  ngaySinh: string;
  gioiTinh: string;
  soDienThoai: string;
  email: string;
  chucVu: string;
  trangThaiLamViec: boolean;
}

export interface NhanVienUpdate {
  hoTen: string;
  ngaySinh: string;
  gioiTinh: string;
  soDienThoai: string;
  email: string;
  chucVu: string;
  trangThaiLamViec: boolean;
}