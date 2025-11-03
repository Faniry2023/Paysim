using Microsoft.AspNetCore.Mvc;

namespace PaySim.Controllers
{
    public class TransactionMobileController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
