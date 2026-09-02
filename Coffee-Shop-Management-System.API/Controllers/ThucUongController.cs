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
    public class ThucUongController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ThucUongController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/ThucUong
        [HttpGet]
        [Authorize(Roles = "BanHang,QuanLy")]
        public async Task<ActionResult<IEnumerable<ThucUong>>> GetAll()
        {
            return await _context.ThucUongs
                .Include(t => t.DanhMucThucUong)
                .ToListAsync();
        }

        // GET: api/ThucUong/1
        [HttpGet("{id}")]
        [Authorize(Roles = "BanHang,QuanLy")]
        public async Task<ActionResult<ThucUong>> GetById(int id)
        {
            var thucUong = await _context.ThucUongs
                .Include(t => t.DanhMucThucUong)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (thucUong == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy thức uống."
                });
            }

            return thucUong;
        }

        // POST: api/ThucUong
        [HttpPost]
        [Authorize(Roles = "QuanLy")]
        public async Task<ActionResult<ThucUong>> Create(
            ThucUongCreateDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.TenThucUong))
            {
                return BadRequest(new
                {
                    message = "Tên thức uống không được để trống."
                });
            }

            if (dto.GiaSizeM <= 0 || dto.GiaSizeL <= 0)
            {
                return BadRequest(new
                {
                    message = "Giá size M và size L phải lớn hơn 0."
                });
            }

            var danhMucTonTai = await _context.DanhMucThucUongs
                .AnyAsync(dm => dm.Id == dto.DanhMucThucUongId);

            if (!danhMucTonTai)
            {
                return BadRequest(new
                {
                    message = "Danh mục thức uống không tồn tại."
                });
            }

            var thucUong = new ThucUong
            {
                TenThucUong = dto.TenThucUong.Trim(),
                GiaSizeM = dto.GiaSizeM,
                GiaSizeL = dto.GiaSizeL,
                HinhAnh = dto.HinhAnh,
                TrangThai = dto.TrangThai,
                DanhMucThucUongId = dto.DanhMucThucUongId
            };

            _context.ThucUongs.Add(thucUong);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = thucUong.Id },
                thucUong
            );
        }

        // PUT: api/ThucUong/1
        [HttpPut("{id}")]
        [Authorize(Roles = "QuanLy")]
        public async Task<IActionResult> Update(
            int id,
            ThucUongUpdateDto dto)
        {
            var thucUong = await _context.ThucUongs.FindAsync(id);

            if (thucUong == null)
            {
                return NotFound(new
                {
                    message = "Không tìm thấy thức uống."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.TenThucUong))
            {
                return BadRequest(new
                {
                    message = "Tên thức uống không được để trống."
                });
            }

            if (dto.GiaSizeM <= 0 || dto.GiaSizeL <= 0)
            {
                return BadRequest(new
                {
                    message = "Giá size M và size L phải lớn hơn 0."
                });
            }

            var danhMucTonTai = await _context.DanhMucThucUongs
                .AnyAsync(dm => dm.Id == dto.DanhMucThucUongId);

            if (!danhMucTonTai)
            {
                return BadRequest(new
                {
                    message = "Danh mục thức uống không tồn tại."
                });
            }

            thucUong.TenThucUong = dto.TenThucUong.Trim();
            thucUong.GiaSizeM = dto.GiaSizeM;
            thucUong.GiaSizeL = dto.GiaSizeL;
            thucUong.HinhAnh = dto.HinhAnh;
            thucUong.TrangThai = dto.TrangThai;
            thucUong.DanhMucThucUongId = dto.DanhMucThucUongId;

            await _context.SaveChangesAsync();

            return Ok(thucUong);
        }

        // GET: api/ThucUong/timkiem?ten=ca phe
        [HttpGet("timkiem")]
        [Authorize(Roles = "BanHang,QuanLy")]
        public async Task<ActionResult<IEnumerable<ThucUong>>> TimKiem(
            string ten)
        {
            var ketQua = await _context.ThucUongs
                .Include(t => t.DanhMucThucUong)
                .Where(t => t.TenThucUong.Contains(ten))
                .ToListAsync();

            return Ok(ketQua);
        }
    }
}