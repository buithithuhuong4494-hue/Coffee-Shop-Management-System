namespace Coffee_Shop_Management_System.API.DTOs
{
    public class ChiTietDonHangCreateDto
    {
        public int ThucUongId { get; set; }

        public string Size { get; set; } = string.Empty;

        public int SoLuong { get; set; }
    }
}