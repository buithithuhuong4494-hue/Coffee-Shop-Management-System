using System.ComponentModel.DataAnnotations;

namespace Coffee_Shop_Management_System.API.Models
{
    public class DanhMucThucUong
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string TenDanhMuc { get; set; } = string.Empty;

        public bool TrangThai { get; set; } = true;
    }
}
