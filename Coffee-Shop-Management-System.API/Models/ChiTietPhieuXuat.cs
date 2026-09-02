using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class ChiTietPhieuXuat
    {
        [Key]
        public int Id { get; set; }

        public int PhieuXuatId { get; set; }

        public int NguyenLieuId { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal SoLuong { get; set; }

        public PhieuXuat? PhieuXuat { get; set; }

        public NguyenLieu? NguyenLieu { get; set; }
    }
}