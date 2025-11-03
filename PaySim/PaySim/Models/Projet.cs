namespace PaySim.Models
{
    public class Projet
    {
        public Guid Id { get; set; }
        public string? IdUtilisateur {  get; set; }
        public string? CleApi {  get; set; }
        public string? NomProjet {  get; set; }
        public string? Description {  get; set; }
        public string? Lien {  get; set; }
    }
}
