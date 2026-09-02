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
    [Authorize(Roles = "QuanLy")]
    public class PhieuNhapController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PhieuNhapController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var danhSach = await _context.PhieuNhaps
                .Select(p => new
                {
                    id = p.Id,

                    nhanVienId = p.NhanVienId,

                    nhanVien = new
                    {
                        id = p.NhanVien!.Id,
                        maNhanVien = p.NhanVien.MaNhanVien,
                        hoTen = p.NhanVien.HoTen
                    },

                    ngayNhap = p.NgayNhap,

                    tongTien = p.TongTien,

                    ghiChu = p.GhiChu,

                    chiTietPhieuNhaps = p.ChiTietPhieuNhaps
                        .Select(ct => new
                        {
                            id = ct.Id,

                            phieuNhapId = ct.PhieuNhapId,

                            nguyenLieuId = ct.NguyenLieuId,

                            nguyenLieu = new
                            {
                                id = ct.NguyenLieu!.Id,
                                tenNguyenLieu = ct.NguyenLieu.TenNguyenLieu,
                                donViTinh = ct.NguyenLieu.DonViTinh
                            },

                            soLuong = ct.SoLuong,

                            donGia = ct.DonGia,

                            thanhTien = ct.ThanhTien
                        })
                        .ToList()
                })
                .OrderByDescending(p => p.ngayNhap)
                .ToListAsync();

            return Ok(danhSach);
        }

        [HttpPost]
        public async Task<IActionResult> Create(PhieuNhapCreateDto dto)
        {
            if (dto.ChiTiet == null || dto.ChiTiet.Count == 0)
            {
                return BadRequest(new
                {
                    message = "Phiếu nhập phải có ít nhất một nguyên liệu."
                });
            }

            var nhanVien = await _context.NhanViens.FindAsync(dto.NhanVienId);

            if (nhanVien == null)
            {
                return BadRequest(new
                {
                    message = "Nhân viên không tồn tại."
                });
            }

            var phieuNhap = new PhieuNhap
            {
                NhanVienId = dto.NhanVienId,
                NgayNhap = DateTime.Now,
                GhiChu = dto.GhiChu,
                TongTien = 0
            };

            decimal tongTien = 0;

            foreach (var item in dto.ChiTiet)
            {
                if (item.SoLuong <= 0 || item.DonGia <= 0)
                {
                    return BadRequest(new
                    {
                        message = "Số lượng và đơn giá phải lớn hơn 0."
                    });
                }

                var nguyenLieu = await _context.NguyenLieus
                    .FindAsync(item.NguyenLieuId);

                if (nguyenLieu == null)
                {
                    return BadRequest(new
                    {
                        message = $"Nguyên liệu Id {item.NguyenLieuId} không tồn tại."
                    });
                }

                var thanhTien = item.SoLuong * item.DonGia;

                tongTien += thanhTien;

                phieuNhap.ChiTietPhieuNhaps.Add(
                    new ChiTietPhieuNhap
                    {
                        NguyenLieuId = item.NguyenLieuId,
                        SoLuong = item.SoLuong,
                        DonGia = item.DonGia,
                        ThanhTien = thanhTien
                    }
                );

                // Tăng tồn kho
                nguyenLieu.SoLuongTon += item.SoLuong;
            }

            phieuNhap.TongTien = tongTien;

            _context.PhieuNhaps.Add(phieuNhap);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Tạo phiếu nhập thành công.",
                id = phieuNhap.Id,
                nhanVienId = phieuNhap.NhanVienId,
                ngayNhap = phieuNhap.NgayNhap,
                tongTien = phieuNhap.TongTien,
                ghiChu = phieuNhap.GhiChu
            });
        }
    }
}