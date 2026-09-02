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
    public class DanhMucThucUongController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DanhMucThucUongController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Authorize(Roles = "BanHang,QuanLy")]
        public async Task<ActionResult<IEnumerable<DanhMucThucUong>>> GetAll( string? tenDanhMuc)
        {
            var query = _context.DanhMucThucUongs.AsQueryable();

            if (!string.IsNullOrWhiteSpace(tenDanhMuc))
            {
                query = query.Where(x =>
                    x.TenDanhMuc.Contains(tenDanhMuc));
            }

            return await query.ToListAsync();
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "BanHang,QuanLy")]
        public async Task<ActionResult<DanhMucThucUong>> GetById(int id)
        {
            var danhMuc = await _context.DanhMucThucUongs.FindAsync(id);

            if (danhMuc == null)
            {
                return NotFound();
            }

            return danhMuc;
        }

        [HttpPost]
        [Authorize(Roles = "QuanLy")]
        public async Task<ActionResult<DanhMucThucUong>> Create(
            DanhMucThucUongCreateDto dto)
        {
            var danhMuc = new DanhMucThucUong
            {
                TenDanhMuc = dto.TenDanhMuc,
                TrangThai = dto.TrangThai
            };

            _context.DanhMucThucUongs.Add(danhMuc);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = danhMuc.Id },
                danhMuc
            );
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "QuanLy")]
        public async Task<IActionResult> Update(
            int id,
            DanhMucThucUongUpdateDto dto)
        {
            var danhMuc = await _context.DanhMucThucUongs.FindAsync(id);

            if (danhMuc == null)
            {
                return NotFound();
            }

            danhMuc.TenDanhMuc = dto.TenDanhMuc;
            danhMuc.TrangThai = dto.TrangThai;

            await _context.SaveChangesAsync();

            return Ok(danhMuc);
        }
    }
}