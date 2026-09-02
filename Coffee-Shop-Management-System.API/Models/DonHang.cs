using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coffee_Shop_Management_System.API.Models
{
    public class DonHang
    {
        [Key]
        public int Id { get; set; }

        public int NhanVienId { get; set; }

        public DateTime NgayGioTao { get; set; } = DateTime.Now;

        [Column(TypeName = "decimal(18,2)")]
        public decimal TongTien { get; set; } = 0;

        [MaxLength(30)]
        public string TrangThai { get; set; } = "Mới tạo";

        public NhanVien? NhanVien { get; set; }

        public ICollection<ChiTietDonHang> ChiTietDonHangs { get; set; }
            = new List<ChiTietDonHang>();
    }
}