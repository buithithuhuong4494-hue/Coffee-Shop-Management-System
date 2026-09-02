namespace Coffee_Shop_Management_System.API.DTOs
{
    public class NguyenLieuCreateDto
    {
        public string TenNguyenLieu { get; set; } = string.Empty;

        public string DonViTinh { get; set; } = string.Empty;

        public bool TrangThai { get; set; } = true;
    }
}
