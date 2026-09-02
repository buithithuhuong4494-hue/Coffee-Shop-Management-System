export interface ThucUong {
  id: number;
  tenThucUong: string;
  giaSizeM: number;
  giaSizeL: number;
  hinhAnh?: string | null;
  trangThai: boolean;
  danhMucThucUongId: number;
  danhMucThucUong?: any;
}

export interface ThucUongCreate {
  tenThucUong: string;
  giaSizeM: number;
  giaSizeL: number;
  hinhAnh?: string | null;
  trangThai: boolean;
  danhMucThucUongId: number;
}

export interface ThucUongUpdate {
  tenThucUong: string;
  giaSizeM: number;
  giaSizeL: number;
  hinhAnh?: string | null;
  trangThai: boolean;
  danhMucThucUongId: number;
}