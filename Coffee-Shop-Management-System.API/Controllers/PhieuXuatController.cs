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
    public class PhieuXuatController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PhieuXuatController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var danhSach = await _context.PhieuXuats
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

                    ngayXuat = p.NgayXuat,
                    lyDoXuat = p.LyDoXuat,
                    ghiChu = p.GhiChu,

                    chiTietPhieuXuats = p.ChiTietPhieuXuats
                        .Select(ct => new
                        {
                            id = ct.Id,
                            phieuXuatId = ct.PhieuXuatId,
                            nguyenLieuId = ct.NguyenLieuId,

                            nguyenLieu = new
                            {
                                id = ct.NguyenLieu!.Id,
                                tenNguyenLieu = ct.NguyenLieu.TenNguyenLieu,
                                donViTinh = ct.NguyenLieu.DonViTinh
                            },

                            soLuong = ct.SoLuong
                        })
                        .ToList()
                })
                .OrderByDescending(p => p.ngayXuat)
                .ToListAsync();

            return Ok(danhSach);
        }

        [HttpPost]
        public async Task<IActionResult> Create(PhieuXuatCreateDto dto)
        {
            if (dto.ChiTiet == null || dto.ChiTiet.Count == 0)
            {
                return BadRequest(new
                {
                    message = "Phiếu xuất phải có ít nhất một nguyên liệu."
                });
            }

            var nhanVien = await _context.NhanViens.FindAsync(dto.NhanVienId);
            if (nhanVien == null || !nhanVien.TrangThaiLamViec)
            {
                return BadRequest(new
                {
                    message = "Nhân viên không tồn tại hoặc đã ngừng làm việc."
                });
            }

            var phieuXuat = new PhieuXuat
            {
                NhanVienId = dto.NhanVienId,
                NgayXuat = DateTime.Now,
                LyDoXuat = dto.LyDoXuat,
                GhiChu = dto.GhiChu
            };

            foreach (var item in dto.ChiTiet)
            {
                if (item.SoLuong <= 0)
                {
                    return BadRequest(new
                    {
                        message = "Số lượng xuất phải lớn hơn 0."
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

                if (item.SoLuong > nguyenLieu.SoLuongTon)
                {
                    return BadRequest(new
                    {
                        message = $"Nguyên liệu '{nguyenLieu.TenNguyenLieu}' không đủ tồn kho."
                    });
                }

                phieuXuat.ChiTietPhieuXuats.Add(
                    new ChiTietPhieuXuat
                    {
                        NguyenLieuId = item.NguyenLieuId,
                        SoLuong = item.SoLuong
                    }
                );

                // Giảm tồn kho
                nguyenLieu.SoLuongTon -= item.SoLuong;
            }

            _context.PhieuXuats.Add(phieuXuat);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Tạo phiếu xuất thành công.",
                id = phieuXuat.Id,
                nhanVienId = phieuXuat.NhanVienId,
                ngayXuat = phieuXuat.NgayXuat,
                lyDoXuat = phieuXuat.LyDoXuat,
                ghiChu = phieuXuat.GhiChu
            });
        }
    }
}