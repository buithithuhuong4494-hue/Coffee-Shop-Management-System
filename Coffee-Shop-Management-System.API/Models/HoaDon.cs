using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class HoaDon
    {
        [Key]
        public int Id { get; set; }

        public int DonHangId { get; set; }

        public DateTime NgayGioThanhToan { get; set; } = DateTime.Now;

        [Column(TypeName = "decimal(18,2)")]
        public decimal TongTien { get; set; }

        [MaxLength(50)]
        public string? PhuongThucThanhToan { get; set; }

        public DonHang? DonHang { get; set; }
    }
}