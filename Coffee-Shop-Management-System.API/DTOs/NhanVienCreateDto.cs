namespace Coffee_Shop_Management_System.API.DTOs
{
    public class NhanVienCreateDto
    {
        public string HoTen { get; set; } = string.Empty;
        public DateOnly? NgaySinh { get; set; }
        public string? GioiTinh { get; set; }
        public string? SoDienThoai { get; set; }
        public string? Email { get; set; }
        public string? ChucVu { get; set; }
        public bool TrangThaiLamViec { get; set; } = true;
    }
}
