using Microsoft.EntityFrameworkCore;
using PaySim.Models;

namespace PaySim.Data
{
    public class DataContext(DbContextOptions<DataContext> options) : DbContext(options)
    {
        public DbSet<CarteVisa> Cartes { get; set; }
        public DbSet<MobileMoney> Moneys { get; set; }
        public DbSet<Utilisateur> Utilisateurs { get; set; }
        public DbSet<Projet> Projets { get; set; }
    }
}
