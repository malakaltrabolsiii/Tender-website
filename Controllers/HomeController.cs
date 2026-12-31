using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using TenderWebsite.Models;

namespace TenderWebsite.Controllers
{
    public class HomeController : Controller
    {
        TenderDbContext db;
        public HomeController(TenderDbContext context)
        {
            db = context;
        }
        public IActionResult HomePage()
        {
            return View();
        }
        public IActionResult LoginPage()
        {
            return View();
        }
        public IActionResult CreateAccount()
        {
            return View();
        }
       
        public IActionResult tenders()
        {
            
            var AllTenders = db.Tenders.Where(t => t.TenderStatus == "نشطة")
              .ToList();
            return View(AllTenders);
        }

        [HttpPost]
        public IActionResult Login(User model)
        {
            var user = db.Users.FirstOrDefault(u => u.Email == model.Email && u.Password == model.Password);
            
            if (user == null)
            {
                ViewData["message"] = "البريد الإلكتروني أو كلمة المرور غير صحيحة";
                return View("LoginPage");
            }
            else
            {
                HttpContext.Session.SetInt32("ID", user.UserId);
                if (user.UserType == "Admin")
                {
                    return RedirectToAction("AdminDashboard", "Admin");
                }
                else if (user.UserType == "Company")
                {
                    return RedirectToAction("AvailableTenders", "Company");
                }

                else
                {
                    return RedirectToAction("EntityDashboard", "Entity");
                }
            }
        }


        [HttpPost]
        public IActionResult SaveAccount(User model) {

          
            db.Users.Add(model);
            db.SaveChanges();
            ViewData["message"] = "لقد تم إنشاء حسابك بنجاح";
            return View("CreateAccount");
        }
    }
}
