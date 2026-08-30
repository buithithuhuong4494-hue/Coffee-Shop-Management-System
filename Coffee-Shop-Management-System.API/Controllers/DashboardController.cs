using Coffee_Shop_Management_System.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Coffee_Shop_Management_System.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            // Tổng số nhân viên
            var tongNhanVien = await _context.NhanViens.CountAsync();

            // Nhân viên đang làm việc
            var nhanVienDangLamViec = await _context.NhanViens
                .CountAsync(nv => nv.TrangThaiLamViec);

            // Tổng số thức uống
            var tongThucUong = await _context.ThucUongs.CountAsync();

            // Thức uống đang bán
            var thucUongDangBan = await _context.ThucUongs
                .CountAsync(tu => tu.TrangThai);

            // Tổng số nguyên liệu
            var tongNguyenLieu = await _context.NguyenLieus.CountAsync();

            // Tổng số đơn hàng
            var tongDonHang = await _context.DonHangs.CountAsync();

            // Đơn chưa thanh toán
            var donHangChuaThanhToan = await _context.DonHangs
                .CountAsync(dh => dh.TrangThai != "Đã thanh toán");

            // Tổng số hóa đơn
            var tongHoaDon = await _context.HoaDons.CountAsync();

            // Tổng doanh thu
            var tongDoanhThu = await _context.HoaDons
                .SumAsync(hd => (decimal?)hd.TongTien) ?? 0;

            // Doanh thu hôm nay
            var homNay = DateTime.Today;
            var ngayMai = homNay.AddDays(1);

            var doanhThuHomNay = await _context.HoaDons
                .Where(hd =>
                    hd.NgayGioThanhToan >= homNay &&
                    hd.NgayGioThanhToan < ngayMai)
                .SumAsync(hd => (decimal?)hd.TongTien) ?? 0;

            // Đơn hàng hôm nay
            var donHangHomNay = await _context.DonHangs
                .CountAsync(dh =>
                    dh.NgayGioTao >= homNay &&
                    dh.NgayGioTao < ngayMai);

            // 5 hóa đơn mới nhất
            var hoaDonMoiNhat = await _context.HoaDons
                .AsNoTracking()
                .OrderByDescending(hd => hd.NgayGioThanhToan)
                .Take(5)
                .Select(hd => new
                {
                    hd.Id,
                    hd.DonHangId,
                    hd.NgayGioThanhToan,
                    hd.TongTien,
                    hd.PhuongThucThanhToan,

                    NhanVien = hd.DonHang == null
                        ? null
                        : new
                        {
                            hd.DonHang.NhanVienId,
                            MaNhanVien = hd.DonHang.NhanVien != null
                                ? hd.DonHang.NhanVien.MaNhanVien
                                : null,
                            HoTen = hd.DonHang.NhanVien != null
                                ? hd.DonHang.NhanVien.HoTen
                                : null
                        }
                })
                .ToListAsync();

            return Ok(new
            {
                tongNhanVien,
                nhanVienDangLamViec,

                tongThucUong,
                thucUongDangBan,

                tongNguyenLieu,

                tongDonHang,
                donHangChuaThanhToan,
                donHangHomNay,

                tongHoaDon,

                tongDoanhThu,
                doanhThuHomNay,

                hoaDonMoiNhat
            });
        }
    }
}