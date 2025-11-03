namespace PaySim.Models
{
    public class CarteVisa
    {
        public Guid Id { get; set; }
        public string? NumCarte {  get; set; }
        public string? Nom {  get; set; }
        public string? Prenom {  get; set; }
        public string? DateExpire { get; set; }
        public int Cryptogramme {  get; set; }
        public double Montant {  get; set; }
        public bool IsDateExpire {  get; set; }
    }
}
