using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class NguyenLieu
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(150)]
        public string TenNguyenLieu { get; set; } = string.Empty;

        [Required]
        [MaxLength(30)]
        public string DonViTinh { get; set; } = string.Empty;

        [Column(TypeName = "decimal(18,2)")]
        public decimal SoLuongTon { get; set; } = 0;

        public bool TrangThai { get; set; } = true;
    }
}
