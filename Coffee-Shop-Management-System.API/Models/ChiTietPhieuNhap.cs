using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class ChiTietPhieuNhap
    {
        [Key]
        public int Id { get; set; }

        public int PhieuNhapId { get; set; }

        public int NguyenLieuId { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal SoLuong { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal DonGia { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal ThanhTien { get; set; }

        public PhieuNhap? PhieuNhap { get; set; }

        public NguyenLieu? NguyenLieu { get; set; }
    }
}