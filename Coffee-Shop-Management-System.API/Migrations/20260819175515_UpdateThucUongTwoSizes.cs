using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Coffee_Shop_Management_System.API.Migrations
{
    /// <inheritdoc />
    public partial class UpdateThucUongTwoSizes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "GiaThucUongs");

            migrationBuilder.DropTable(
                name: "SizeThucUongs");

            migrationBuilder.AddColumn<decimal>(
                name: "GiaSizeL",
                table: "ThucUongs",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "GiaSizeM",
                table: "ThucUongs",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GiaSizeL",
                table: "ThucUongs");

            migrationBuilder.DropColumn(
                name: "GiaSizeM",
                table: "ThucUongs");

            migrationBuilder.CreateTable(
                name: "SizeThucUongs",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TenSize = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SizeThucUongs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "GiaThucUongs",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SizeThucUongId = table.Column<int>(type: "int", nullable: false),
                    ThucUongId = table.Column<int>(type: "int", nullable: false),
                    Gia = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GiaThucUongs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GiaThucUongs_SizeThucUongs_SizeThucUongId",
                        column: x => x.SizeThucUongId,
                        principalTable: "SizeThucUongs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_GiaThucUongs_ThucUongs_ThucUongId",
                        column: x => x.ThucUongId,
                        principalTable: "ThucUongs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_GiaThucUongs_SizeThucUongId",
                table: "GiaThucUongs",
                column: "SizeThucUongId");

            migrationBuilder.CreateIndex(
                name: "IX_GiaThucUongs_ThucUongId_SizeThucUongId",
                table: "GiaThucUongs",
                columns: new[] { "ThucUongId", "SizeThucUongId" },
                unique: true);
        }
    }
}
