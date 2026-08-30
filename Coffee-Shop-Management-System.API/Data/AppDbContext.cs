using Coffee_Shop_Management_System.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Coffee_Shop_Management_System.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }
        public DbSet<NhanVien> NhanViens { get; set; }
        public DbSet<DanhMucThucUong> DanhMucThucUongs { get; set; }
        public DbSet<ThucUong> ThucUongs { get; set; }
        public DbSet<NguyenLieu> NguyenLieus { get; set; }
        public DbSet<PhieuNhap> PhieuNhaps { get; set; }
        public DbSet<ChiTietPhieuNhap> ChiTietPhieuNhaps { get; set; }
        public DbSet<PhieuXuat> PhieuXuats { get; set; }
        public DbSet<ChiTietPhieuXuat> ChiTietPhieuXuats { get; set; }
        public DbSet<DonHang> DonHangs { get; set; }
        public DbSet<ChiTietDonHang> ChiTietDonHangs { get; set; }
        public DbSet<HoaDon> HoaDons { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<NhanVien>()
                .HasIndex(nv => nv.MaNhanVien)
                .IsUnique();
            modelBuilder.Entity<DanhMucThucUong>()
                .HasIndex(dm => dm.TenDanhMuc)
                .IsUnique();
            modelBuilder.Entity<NguyenLieu>()
                .HasIndex(nl => nl.TenNguyenLieu)
                .IsUnique();
            modelBuilder.Entity<HoaDon>()
                .HasIndex(hd => hd.DonHangId)
                .IsUnique();
        }
    }
}
