using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PaySim.Migrations
{
    /// <inheritdoc />
    public partial class ajoutCleApi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CleApi",
                table: "Projets",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CleApi",
                table: "Projets");
        }
    }
}
