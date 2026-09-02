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
    public class DonHangController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DonHangController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var danhSach = await _context.DonHangs
                .Select(d => new
                {
                    id = d.Id,

                    nhanVienId = d.NhanVienId,

                    nhanVien = new
                    {
                        id = d.NhanVien!.Id,
                        maNhanVien = d.NhanVien.MaNhanVien,
                        hoTen = d.NhanVien.HoTen
                    },

                    ngayGioTao = d.NgayGioTao,
                    tongTien = d.TongTien,
                    trangThai = d.TrangThai,

                    chiTietDonHangs = d.ChiTietDonHangs
                        .Select(ct => new
                        {
                            id = ct.Id,
                            donHangId = ct.DonHangId,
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
                })
                .OrderByDescending(d => d.ngayGioTao)
                .ToListAsync();

            return Ok(danhSach);
        }

        [HttpPost]
        public async Task<IActionResult> Create(DonHangCreateDto dto)
        {
            if (dto.ChiTiet == null || dto.ChiTiet.Count == 0)
            {
                return BadRequest(new
                {
                    message = "Đơn hàng phải có ít nhất một thức uống."
                });
            }

            var nhanVien = await _context.NhanViens
                .FindAsync(dto.NhanVienId);

            if (nhanVien == null || !nhanVien.TrangThaiLamViec)
            {
                return BadRequest(new
                {
                    message = "Nhân viên không tồn tại hoặc đã ngừng làm việc."
                });
            }

            var donHang = new DonHang
            {
                NhanVienId = dto.NhanVienId,
                NgayGioTao = DateTime.Now,
                TrangThai = "Mới tạo",
                TongTien = 0
            };

            decimal tongTien = 0;

            foreach (var item in dto.ChiTiet)
            {
                var thucUong = await _context.ThucUongs
                    .FindAsync(item.ThucUongId);

                if (thucUong == null)
                {
                    return BadRequest(new
                    {
                        message = $"Thức uống Id {item.ThucUongId} không tồn tại."
                    });
                }

                if (!thucUong.TrangThai)
                {
                    return BadRequest(new
                    {
                        message = $"Thức uống '{thucUong.TenThucUong}' đang ngừng bán."
                    });
                }

                if (item.SoLuong <= 0)
                {
                    return BadRequest(new
                    {
                        message = "Số lượng phải lớn hơn 0."
                    });
                }

                var size = item.Size.Trim().ToUpper();

                decimal donGia;

                if (size == "M")
                {
                    donGia = thucUong.GiaSizeM;
                }
                else if (size == "L")
                {
                    donGia = thucUong.GiaSizeL;
                }
                else
                {
                    return BadRequest(new
                    {
                        message = "Size chỉ được phép là M hoặc L."
                    });
                }

                var thanhTien = donGia * item.SoLuong;

                tongTien += thanhTien;

                donHang.ChiTietDonHangs.Add(
                    new ChiTietDonHang
                    {
                        ThucUongId = item.ThucUongId,
                        Size = size,
                        SoLuong = item.SoLuong,
                        DonGia = donGia,
                        ThanhTien = thanhTien
                    }
                );
            }

            donHang.TongTien = tongTien;

            _context.DonHangs.Add(donHang);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Tạo đơn hàng thành công.",
                id = donHang.Id,
                nhanVienId = donHang.NhanVienId,
                ngayGioTao = donHang.NgayGioTao,
                tongTien = donHang.TongTien,
                trangThai = donHang.TrangThai
            });
        }
    }
}