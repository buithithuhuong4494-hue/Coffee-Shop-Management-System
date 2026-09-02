export interface NguyenLieu {
  id: number;
  tenNguyenLieu: string;
  donViTinh: string;
  soLuongTon: number;
  trangThai: boolean;
}

export interface NguyenLieuCreate {
  tenNguyenLieu: string;
  donViTinh: string;
  trangThai: boolean;
}

export interface NguyenLieuUpdate {
  tenNguyenLieu: string;
  donViTinh: string;
  trangThai: boolean;
}