namespace Coffee_Shop_Management_System.API.DTOs
{
    public class DonHangCreateDto
    {
        public int NhanVienId { get; set; }

        public List<ChiTietDonHangCreateDto> ChiTiet { get; set; }
            = new List<ChiTietDonHangCreateDto>();
    }
}