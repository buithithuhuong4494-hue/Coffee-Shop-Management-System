using Coffee_Shop_Management_System.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Coffee_Shop_Management_System.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "QuanLy")]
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

            // ================================
            // THỐNG KÊ 7 NGÀY GẦN NHẤT
            // ================================

            var ngayBatDau = homNay.AddDays(-6);


            // Doanh thu theo ngày
            var doanhThuTheoNgay = await _context.HoaDons
                .AsNoTracking()
                .Where(hd =>
                    hd.NgayGioThanhToan >= ngayBatDau &&
                    hd.NgayGioThanhToan < ngayMai)
                .GroupBy(hd => hd.NgayGioThanhToan.Date)
                .Select(g => new
                {
                    Ngay = g.Key,
                    DoanhThu = g.Sum(hd => hd.TongTien)
                })
                .ToListAsync();


            // Số đơn hàng theo ngày
            var donHangTheoNgay = await _context.DonHangs
                .AsNoTracking()
                .Where(dh =>
                    dh.NgayGioTao >= ngayBatDau &&
                    dh.NgayGioTao < ngayMai)
                .GroupBy(dh => dh.NgayGioTao.Date)
                .Select(g => new
                {
                    Ngay = g.Key,
                    SoDonHang = g.Count()
                })
                .ToListAsync();


            // Luôn tạo đủ 7 ngày,
            // kể cả ngày không có doanh thu hoặc đơn hàng
            var thongKe7Ngay = Enumerable
                .Range(0, 7)
                .Select(i =>
                {
                    var ngay = ngayBatDau.AddDays(i);

                    var doanhThu =
                        doanhThuTheoNgay
                            .FirstOrDefault(x => x.Ngay == ngay)
                            ?.DoanhThu ?? 0;

                    var soDonHang =
                        donHangTheoNgay
                            .FirstOrDefault(x => x.Ngay == ngay)
                            ?.SoDonHang ?? 0;

                    return new
                    {
                        ngay = ngay.ToString("yyyy-MM-dd"),
                        doanhThu,
                        soDonHang
                    };
                })
                .ToList();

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

                thongKe7Ngay,

                hoaDonMoiNhat
            });
        }
    }
}