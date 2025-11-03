namespace PaySim.Models
{
    public class Utilisateur
    {
        public Guid Id { get; set; }
        public string? IdCarte {  get; set; }
        public string? IdMobileMoney {  get; set; }
        public string? Nom {  get; set; }
        public string? Prenom {  get; set; }
        public string? Email {  get; set; }
        public string? Mdp {  get; set; }
    }
}
