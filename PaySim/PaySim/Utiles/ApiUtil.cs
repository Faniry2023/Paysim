namespace PaySim.Utiles
{
    public static class ApiUtil
    {
        public static string GenerateApi()
        {
            string reponse = string.Empty;
            string lettreMin = "abcdefghijklmnopqrstuvwxyz";
            string caractere = ",;.:!+*?/\\@)(}{#&|_[]=$€ù%";
            int nombre = 19;
            Random rnd = new Random();
            for (int i = 0; i <= nombre; i++)
            {
                if(i == 6 || i == 12 || i == 18)
                {
                    reponse += "-";
                }
                int choix = rnd.Next(1,5);
                switch (choix)
                {
                    case 1:
                        reponse += lettreMin[rnd.Next(0, lettreMin.Length)].ToString();
                        break;
                    case 2:
                        reponse += lettreMin[rnd.Next(0, lettreMin.Length)].ToString().ToUpper();
                        break;
                    case 3:
                        reponse += caractere[rnd.Next(0, lettreMin.Length)].ToString();
                        break;
                    default:
                        reponse += rnd.Next(0, 10).ToString();
                        break;
                }
            }
            reponse += "_guid:" + Guid.NewGuid();
            return reponse;
        }
    }
}
