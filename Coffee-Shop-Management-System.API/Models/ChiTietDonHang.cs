using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class ChiTietDonHang
    {
        [Key]
        public int Id { get; set; }

        public int DonHangId { get; set; }

        public int ThucUongId { get; set; }

        [Required]
        [MaxLength(5)]
        public string Size { get; set; } = string.Empty;

        public int SoLuong { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal DonGia { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal ThanhTien { get; set; }

        public DonHang? DonHang { get; set; }

        public ThucUong? ThucUong { get; set; }
    }
}