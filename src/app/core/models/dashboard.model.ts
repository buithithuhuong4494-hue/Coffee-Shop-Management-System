export interface DashboardHoaDonMoiNhat {
  id: number;
  donHangId: number;
  ngayGioThanhToan: string;
  tongTien: number;
  phuongThucThanhToan?: string | null;

  nhanVien?: {
    nhanVienId: number;
    maNhanVien?: string | null;
    hoTen?: string | null;
  } | null;
}

export interface DashboardThongKeNgay {

  ngay: string;

  doanhThu: number;

  soDonHang: number;

}

export interface Dashboard {
  tongNhanVien: number;
  nhanVienDangLamViec: number;

  tongThucUong: number;
  thucUongDangBan: number;

  tongNguyenLieu: number;

  tongDonHang: number;
  donHangChuaThanhToan: number;
  donHangHomNay: number;

  tongHoaDon: number;

  tongDoanhThu: number;
 doanhThuHomNay: number;

thongKe7Ngay: DashboardThongKeNgay[];

hoaDonMoiNhat: DashboardHoaDonMoiNhat[];
}