namespace Coffee_Shop_Management_System.API.DTOs
{
    public class PhieuNhapCreateDto
    {
        public int NhanVienId { get; set; }

        public string? GhiChu { get; set; }

        public List<ChiTietPhieuNhapCreateDto> ChiTiet { get; set; }
            = new List<ChiTietPhieuNhapCreateDto>();
    }
}