namespace Coffee_Shop_Management_System.API.DTOs
{
    public class PhieuXuatCreateDto
    {
        public int NhanVienId { get; set; }

        public string? LyDoXuat { get; set; }

        public string? GhiChu { get; set; }

        public List<ChiTietPhieuXuatCreateDto> ChiTiet { get; set; }
            = new List<ChiTietPhieuXuatCreateDto>();
    }
}