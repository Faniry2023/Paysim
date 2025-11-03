using PaySim.Utiles;

namespace PaySim.Tests
{
    public class UnitTest1
    {
        [Fact]
        public void TestIsDateExpire()
        {
            string date = "07/2025";
            var result = DateExpireUtil.isExpire(date);
            Assert.True(result);
        }
        [Fact]
        public void TestIsNotDateExpire()
        {
            string date = "12/2025";
            var result = DateExpireUtil.isExpire(date);
            Assert.False(result);
        }
        [Fact]
        public void TestHashAndVerifyPassword()
        {
            string password = "Jhon,2025#";
            string passwordFalse = "Jhon,2025";
            string passwordHash = Crypt.HashPassword(password);

            var resultOk = Crypt.VerifyPassword(password, passwordHash);
            var resultNonOk = Crypt.VerifyPassword(passwordFalse, passwordHash);
            Assert.True(resultOk);
            Assert.False(resultNonOk);
            
        }
    }
}