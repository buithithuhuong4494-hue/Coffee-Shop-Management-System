using System.ComponentModel.DataAnnotations;

namespace Coffee_Shop_Management_System.API.Models
{
    public class PhieuXuat
    {
        [Key]
        public int Id { get; set; }

        public int NhanVienId { get; set; }

        public DateTime NgayXuat { get; set; } = DateTime.Now;

        [MaxLength(255)]
        public string? LyDoXuat { get; set; }

        [MaxLength(255)]
        public string? GhiChu { get; set; }

        public NhanVien? NhanVien { get; set; }

        public ICollection<ChiTietPhieuXuat> ChiTietPhieuXuats { get; set; }
            = new List<ChiTietPhieuXuat>();
    }
}