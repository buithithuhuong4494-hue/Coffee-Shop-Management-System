using Coffee_Shop_Management_System.API.Data;
using Coffee_Shop_Management_System.API.DTOs;
using Coffee_Shop_Management_System.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Coffee_Shop_Management_System.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "BanHang,QuanLy")]
    public class HoaDonController : ControllerBase
    {
        private readonly AppDbContext _context;

        public HoaDonController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var danhSach = await _context.HoaDons
                .Select(hd => new
                {
                    id = hd.Id,
                    donHangId = hd.DonHangId,
                    ngayGioThanhToan = hd.NgayGioThanhToan,
                    tongTien = hd.TongTien,
                    phuongThucThanhToan = hd.PhuongThucThanhToan,

                    donHang = new
                    {
                        id = hd.DonHang!.Id,
                        nhanVienId = hd.DonHang.NhanVienId,
                        ngayGioTao = hd.DonHang.NgayGioTao,
                        tongTien = hd.DonHang.TongTien,
                        trangThai = hd.DonHang.TrangThai,

                        nhanVien = new
                        {
                            id = hd.DonHang.NhanVien!.Id,
                            maNhanVien = hd.DonHang.NhanVien.MaNhanVien,
                            hoTen = hd.DonHang.NhanVien.HoTen
                        },

                        chiTietDonHangs = hd.DonHang.ChiTietDonHangs
                            .Select(ct => new
                            {
                                id = ct.Id,
                                thucUongId = ct.ThucUongId,

                                thucUong = new
                                {
                                    id = ct.ThucUong!.Id,
                                    tenThucUong = ct.ThucUong.TenThucUong
                                },

                                size = ct.Size,
                                soLuong = ct.SoLuong,
                                donGia = ct.DonGia,
                                thanhTien = ct.ThanhTien
                            })
                            .ToList()
                    }
                })
                .OrderByDescending(hd => hd.ngayGioThanhToan)
                .ToListAsync();

            return Ok(danhSach);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var hoaDon = await _context.HoaDons
                .Where(hd => hd.Id == id)
                .Select(hd => new
                {
                    id = hd.Id,
                    donHangId = hd.DonHangId,
                    ngayGioThanhToan = hd.NgayGioThanhToan,
                    tongTien = hd.TongTien,
                    phuongThucThanhToan = hd.PhuongThucThanhToan,

                    donHang = new
                    {
                        id = hd.DonHang!.Id,
                        nhanVienId = hd.DonHang.NhanVienId,
                        ngayGioTao = hd.DonHang.NgayGioTao,
                        tongTien = hd.DonHang.TongTien,
                        trangThai = hd.DonHang.TrangThai,

                        nhanVien = new
                        {
                            id = hd.DonHang.NhanVien!.Id,
                            maNhanVien = hd.DonHang.NhanVien.MaNhanVien,
                            hoTen = hd.DonHang.NhanVien.HoTen
                        },

                        chiTietDonHangs = hd.DonHang.ChiTietDonHangs
                            .Select(ct => new
                            {
                                id = ct.Id,
                                thucUongId = ct.ThucUongId,
                                thucUong = new
                                {
                                    id = ct.ThucUong!.Id,
                                    tenThucUong = ct.ThucUong.TenThucUong
                                },
                                size = ct.Size,
                                soLuong = ct.SoLuong,
                                donGia = ct.DonGia,
                                thanhTien = ct.ThanhTien
                            })
                            .ToList()
                    }
                })
                .FirstOrDefaultAsync();

            if (hoaDon == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy hóa đơn."
                });
            }

            return Ok(hoaDon);
        }

        [HttpPost("{id}/thanhtoan")]
        public async Task<IActionResult> ThanhToan(
    int id,
    ThanhToanDto dto)
        {
            var donHang = await _context.DonHangs
                .Include(d => d.ChiTietDonHangs)
                .FirstOrDefaultAsync(d => d.Id == id);

            if (string.IsNullOrWhiteSpace(dto.PhuongThucThanhToan))
            {
                return BadRequest(new
                {
                    message = "Vui lòng chọn phương thức thanh toán."
                });
            }

            if (donHang == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy đơn hàng."
                });
            }

            if (donHang.TrangThai == "Đã thanh toán")
            {
                return BadRequest(new
                {
                    message = "Đơn hàng đã được thanh toán."
                });
            }

            if (donHang.ChiTietDonHangs == null ||
                donHang.ChiTietDonHangs.Count == 0)
            {
                return BadRequest(new
                {
                    message = "Đơn hàng chưa có thức uống."
                });
            }

            decimal tongTien = donHang.ChiTietDonHangs
                .Sum(ct => ct.ThanhTien);

            donHang.TongTien = tongTien;
            donHang.TrangThai = "Đã thanh toán";

            var hoaDon = new HoaDon
            {
                DonHangId = donHang.Id,
                NgayGioThanhToan = DateTime.Now,
                TongTien = tongTien,
                PhuongThucThanhToan = dto.PhuongThucThanhToan
            };

            _context.HoaDons.Add(hoaDon);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Thanh toán thành công.",
                id = hoaDon.Id,
                donHangId = hoaDon.DonHangId,
                ngayGioThanhToan = hoaDon.NgayGioThanhToan,
                tongTien = hoaDon.TongTien,
                phuongThucThanhToan = hoaDon.PhuongThucThanhToan
            });
        }
    }
}