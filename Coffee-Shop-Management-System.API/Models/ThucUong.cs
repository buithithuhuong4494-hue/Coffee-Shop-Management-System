using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class ThucUong
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(150)]
        public string TenThucUong { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal GiaSizeM { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal GiaSizeL { get; set; }

        [MaxLength(255)]
        public string? HinhAnh { get; set; }

        public bool TrangThai { get; set; } = true;

        public int DanhMucThucUongId { get; set; }

        [ForeignKey("DanhMucThucUongId")]
        public DanhMucThucUong? DanhMucThucUong { get; set; }
    }
}