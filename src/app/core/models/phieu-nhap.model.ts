export interface ChiTietPhieuNhap {
  id: number;
  phieuNhapId: number;
  nguyenLieuId: number;
  soLuong: number;
  donGia: number;
  thanhTien: number;
}

export interface PhieuNhapComponent {
  id: number;
  nhanVienId: number;
  ngayNhap: string;
  tongTien: number;
  ghiChu?: string | null;
  chiTietPhieuNhaps: ChiTietPhieuNhap[];
}

export interface ChiTietPhieuNhapCreate {
  nguyenLieuId: number;
  soLuong: number;
  donGia: number;
}

export interface PhieuNhapCreate {
  nhanVienId: number;
  ghiChu?: string | null;
  chiTiet: ChiTietPhieuNhapCreate[];
}