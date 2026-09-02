export interface HoaDon {
  id: number;
  donHangId: number;
  ngayGioThanhToan: string;
  tongTien: number;
  phuongThucThanhToan?: string | null;
  donHang?: any;
}

export interface ThanhToanRequest {
  phuongThucThanhToan: string;
}