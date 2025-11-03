using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PaySim.Migrations
{
    /// <inheritdoc />
    public partial class AjoutisDateExpire : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Devise",
                table: "Cartes");

            migrationBuilder.AddColumn<bool>(
                name: "IsDateExpire",
                table: "Cartes",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsDateExpire",
                table: "Cartes");

            migrationBuilder.AddColumn<string>(
                name: "Devise",
                table: "Cartes",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
