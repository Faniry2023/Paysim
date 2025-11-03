namespace PaySim.Utiles
{
    public class TransCarte
    {
        public string? CleApi {  get; set; }
        public string? NumCarte_CLient {  get; set; }
        public string? NumCarte_Site {  get; set; }
        public string? DateExpire { get; set; }
        public int Cvv {  get; set; }
        public double Montant {  get; set; }
    }
}
