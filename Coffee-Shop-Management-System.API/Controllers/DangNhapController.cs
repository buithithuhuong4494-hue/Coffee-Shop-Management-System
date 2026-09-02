using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Coffee_Shop_Management_System.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace Coffee_Shop_Management_System.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [AllowAnonymous]
    public class DangNhapController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public DangNhapController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpPost]
        public IActionResult DangNhap(TaiKhoanDangNhap taiKhoan)
        {
            string? vaiTro = null;

            if (
                taiKhoan.TenDangNhap == "banhang" &&
                taiKhoan.MatKhau == "123456"
            )
            {
                vaiTro = "BanHang";
            }
            else if (
                taiKhoan.TenDangNhap == "quanly" &&
                taiKhoan.MatKhau == "123456"
            )
            {
                vaiTro = "QuanLy";
            }
            else
            {
                return Unauthorized(new
                {
                    message = "Tên đăng nhập hoặc mật khẩu không đúng."
                });
            }

            var token = TaoToken(
                taiKhoan.TenDangNhap,
                vaiTro
            );

            return Ok(new
            {
                message = "Đăng nhập thành công",
                tenDangNhap = taiKhoan.TenDangNhap,
                vaiTro = vaiTro,
                token = token
            });
        }

        private string TaoToken(
            string tenDangNhap,
            string vaiTro
        )
        {
            var jwtKey =
                _configuration["Jwt:Key"];

            var jwtIssuer =
                _configuration["Jwt:Issuer"];

            var jwtAudience =
                _configuration["Jwt:Audience"];

            var claims = new[]
            {
                new Claim(
                    ClaimTypes.Name,
                    tenDangNhap
                ),

                new Claim(
                    ClaimTypes.Role,
                    vaiTro
                )
            };

            var key =
                new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(jwtKey!)
                );

            var credentials =
                new SigningCredentials(
                    key,
                    SecurityAlgorithms.HmacSha256
                );

            var token = new JwtSecurityToken(
                issuer: jwtIssuer,
                audience: jwtAudience,
                claims: claims,
                expires: DateTime.Now.AddHours(8),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler()
                .WriteToken(token);
        }
    }
}