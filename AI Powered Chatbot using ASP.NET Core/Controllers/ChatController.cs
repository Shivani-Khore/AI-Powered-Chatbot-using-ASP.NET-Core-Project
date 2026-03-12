using Microsoft.AspNetCore.Mvc;

namespace AI_Powered_Chatbot_using_ASP.NET_Core.Controllers
{
   

    public class ChatController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public JsonResult SendMessage(string message)
        {
            string response = "You said: " + message;

            return Json(new { reply = response });
        }
    }
}
