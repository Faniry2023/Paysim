namespace PaySim.Utiles
{
    public static class DateExpireUtil
    {
        public static bool isExpire(string date)
        {
            var monthAndYear = date.Split('/');
            int monthNow = DateTime.Now.Month;
            int yearNow = DateTime.Now.Year;
            if(int.TryParse(monthAndYear[0], out int month) && int.TryParse(monthAndYear[1], out int year))
            {
                if (year < yearNow || (year == yearNow && month < monthNow))
                {
                    return true;
                }
                else
                {
                    return false;
                }
            }
            return true;
        }
        public static string GenerateDateExpire()
        {
            int month = DateTime.Now.Month;
            int year = DateTime.Now.Year;
            if(month == 12)
            {
                month = 1;
                year++;
            }
            else
            {
                month++;
            }
            return $"{month}/{year}";
        }
    }
}
