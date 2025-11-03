namespace PaySim.Utiles
{
    public static class NumCarte
    {
        public static string GenerateNumCarte()
        {
            string result = string.Empty;
            Random rnd = new Random();
            for (int i = 0; i < 4; i++)
            {
                if (i == 0)
                {
                    result += "4";
                    for (int j = 0; j < 3; j++)
                    {
                        result += rnd.Next(0, 10);
                    }
                }
                else
                {
                    for (int j = 0; j < 4; j++)
                    {
                        result += rnd.Next(0, 10);
                    }
                }
                result += " ";
            }
            result = result.Substring(0, result.Length - 1);
            return result;
        }
    }
}
