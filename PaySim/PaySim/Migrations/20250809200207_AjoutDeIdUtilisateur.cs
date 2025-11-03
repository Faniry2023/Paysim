using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PaySim.Migrations
{
    /// <inheritdoc />
    public partial class AjoutDeIdUtilisateur : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "idUtilisateur",
                table: "Moneys",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "idUtilisateur",
                table: "Cartes",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "idUtilisateur",
                table: "Moneys");

            migrationBuilder.DropColumn(
                name: "idUtilisateur",
                table: "Cartes");
        }
    }
}
