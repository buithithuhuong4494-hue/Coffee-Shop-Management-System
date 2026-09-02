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
    public class NguyenLieuController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NguyenLieuController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NguyenLieu>>> GetAll()
        {
            return await _context.NguyenLieus.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<NguyenLieu>> GetById(int id)
        {
            var nguyenLieu = await _context.NguyenLieus.FindAsync(id);

            if (nguyenLieu == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy nguyên liệu."
                });
            }

            return nguyenLieu;
        }

        [HttpPost]
        public async Task<ActionResult<NguyenLieu>> Create(
            NguyenLieuCreateDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.TenNguyenLieu))
            {
                return BadRequest(new
                {
                    message = "Tên nguyên liệu không được để trống."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.DonViTinh))
            {
                return BadRequest(new
                {
                    message = "Đơn vị tính không được để trống."
                });
            }

            var nguyenLieu = new NguyenLieu
            {
                TenNguyenLieu = dto.TenNguyenLieu.Trim(),
                DonViTinh = dto.DonViTinh.Trim(),
                SoLuongTon = 0,
                TrangThai = dto.TrangThai
            };

            _context.NguyenLieus.Add(nguyenLieu);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = nguyenLieu.Id },
                nguyenLieu
            );
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id,
            NguyenLieuUpdateDto dto)
        {
            var nguyenLieu = await _context.NguyenLieus.FindAsync(id);

            if (nguyenLieu == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy nguyên liệu."
                });
            }

            nguyenLieu.TenNguyenLieu = dto.TenNguyenLieu.Trim();
            nguyenLieu.DonViTinh = dto.DonViTinh.Trim();
            nguyenLieu.TrangThai = dto.TrangThai;

            await _context.SaveChangesAsync();

            return Ok(nguyenLieu);
        }

        [HttpGet("timkiem")]
        public async Task<ActionResult<IEnumerable<NguyenLieu>>> TimKiem(
            string ten)
        {
            var ketQua = await _context.NguyenLieus
                .Where(nl => nl.TenNguyenLieu.Contains(ten))
                .ToListAsync();

            return Ok(ketQua);
        }
    }
}