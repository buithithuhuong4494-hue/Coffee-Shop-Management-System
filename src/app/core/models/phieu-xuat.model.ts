export interface ChiTietPhieuXuat {
  id: number;
  phieuXuatId: number;
  nguyenLieuId: number;
  soLuong: number;
}

export interface PhieuXuat {
  id: number;
  nhanVienId: number;
  ngayXuat: string;
  lyDoXuat?: string | null;
  ghiChu?: string | null;
  chiTietPhieuXuats: ChiTietPhieuXuat[];
}

export interface ChiTietPhieuXuatCreate {
  nguyenLieuId: number;
  soLuong: number;
}

export interface PhieuXuatCreate {
  nhanVienId: number;
  lyDoXuat?: string | null;
  ghiChu?: string | null;
  chiTiet: ChiTietPhieuXuatCreate[];
}