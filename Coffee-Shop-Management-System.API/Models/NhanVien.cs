using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class NhanVien
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(10)]
        public string? MaNhanVien { get; set; }

        [Required]
        [MaxLength(100)]
        public string HoTen { get; set; } = string.Empty;

        public DateOnly? NgaySinh { get; set; }

        [MaxLength(10)]
        public string? GioiTinh { get; set; }

        [MaxLength(15)]
        public string? SoDienThoai { get; set; }

        [MaxLength(100)]
        public string? Email { get; set; }

        [MaxLength(50)]
        public string? ChucVu { get; set; }

        public bool TrangThaiLamViec { get; set; } = true;
    }
}