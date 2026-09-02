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
    public class NhanVienController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NhanVienController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NhanVien>>> GetDanhSachNhanVien()
        {
            return await _context.NhanViens.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<NhanVien>> GetNhanVien(int id)
        {
            var nhanVien = await _context.NhanViens.FindAsync(id);

            if (nhanVien == null)
            {
                return NotFound();
            }

            return nhanVien;
        }

        [HttpPost]
        public async Task<ActionResult<NhanVien>> ThemNhanVien(
            NhanVienCreateDto dto)
        {
            var nhanVien = new NhanVien
            {
                HoTen = dto.HoTen,
                NgaySinh = dto.NgaySinh,
                GioiTinh = dto.GioiTinh,
                SoDienThoai = dto.SoDienThoai,
                Email = dto.Email,
                ChucVu = dto.ChucVu,
                TrangThaiLamViec = dto.TrangThaiLamViec
            };

            _context.NhanViens.Add(nhanVien);

            await _context.SaveChangesAsync();

            nhanVien.MaNhanVien = $"H{nhanVien.Id:D3}";

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetNhanVien),
                new { id = nhanVien.Id },
                nhanVien
            );
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> SuaNhanVien( int id, NhanVienUpdateDto dto)
        {
            var nhanVien = await _context.NhanViens.FindAsync(id);

            if (nhanVien == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy nhân viên."
                });
            }

            nhanVien.HoTen = dto.HoTen;
            nhanVien.NgaySinh = dto.NgaySinh;
            nhanVien.GioiTinh = dto.GioiTinh;
            nhanVien.SoDienThoai = dto.SoDienThoai;
            nhanVien.Email = dto.Email;
            nhanVien.ChucVu = dto.ChucVu;
            nhanVien.TrangThaiLamViec = dto.TrangThaiLamViec;

            await _context.SaveChangesAsync();

            return Ok(nhanVien);
        }
    }
}