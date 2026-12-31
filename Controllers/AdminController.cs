using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TenderWebsite.Models;

namespace TenderWebsite.Controllers
{
    public class AdminController : Controller
    {
        TenderDbContext db;
        public AdminController(TenderDbContext context)
        {
            db = context;
        }
        public IActionResult LogOut()
        {
            HttpContext.Session.Remove("ID");
            return RedirectToAction("LoginPage", "Home");
        }
        public IActionResult AdminDashboard()
        {
            int? userId = HttpContext.Session.GetInt32("ID");

            if (!userId.HasValue || userId.Value == 0)
            {
                return RedirectToAction("LoginPage", "Home");
            }


            return View();
        }
        public IActionResult ViewTenders()
        {
            var AllTenders = db.Tenders.ToList();



            return View(AllTenders);
            

        }
        public IActionResult AccountManagement()
        {
            var users = db.Users.ToList();

            return View(users);
          
        }

        public IActionResult AddAdmin()
        {
           

            return View();

        }
        public IActionResult DeleteUser(int id)
        {
            var user = db.Users
                         .Include(u => u.Bids)
                         .FirstOrDefault(u => u.UserId == id);

            if (user != null)
            {
                if (user.Bids != null)
                {
                    db.Bids.RemoveRange(user.Bids);
                }

                db.Users.Remove(user);
                db.SaveChanges();
            }

            return RedirectToAction("AccountManagement");
        }

        [HttpPost]
        public IActionResult SaveAdmin(User model)
        {

           
            db.Users.Add(model);
            db.SaveChanges();
            ViewData["message"] = "Done";
            return View("AddAdmin");
        }

       

    }
}
