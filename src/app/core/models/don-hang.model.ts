export interface ChiTietDonHang {
  id: number;
  donHangId: number;
  thucUongId: number;
  size: string;
  soLuong: number;
  donGia: number;
  thanhTien: number;
}

export interface DonHang {
  id: number;
  nhanVienId: number;
  ngayGioTao: string;
  tongTien: number;
  trangThai: string;
  chiTietDonHangs: ChiTietDonHang[];
}

export interface ChiTietDonHangCreate {
  thucUongId: number;
  size: string;
  soLuong: number;
}

export interface DonHangCreate {
  nhanVienId: number;
  chiTiet: ChiTietDonHangCreate[];
}