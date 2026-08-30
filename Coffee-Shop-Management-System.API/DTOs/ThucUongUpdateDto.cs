namespace Coffee_Shop_Management_System.API.DTOs
{
    public class ThucUongUpdateDto
    {
        public string TenThucUong { get; set; } = string.Empty;

        public decimal GiaSizeM { get; set; }

        public decimal GiaSizeL { get; set; }

        public string? HinhAnh { get; set; }

        public bool TrangThai { get; set; }

        public int DanhMucThucUongId { get; set; }
    }
}