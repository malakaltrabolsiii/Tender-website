using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TenderWebsite.Models;

namespace TenderWebsite.Controllers
{
    public class CompanyController : Controller
    {
        TenderDbContext db;
        public CompanyController(TenderDbContext context)
        {
            db = context;
        }
        public IActionResult LogOut()
        {
            HttpContext.Session.Remove("ID");
            return RedirectToAction("LoginPage", "Home");
        }
        public IActionResult AvailableTenders() 
        {
            int? userId = HttpContext.Session.GetInt32("ID");

            if (!userId.HasValue || userId.Value == 0)
            {
                return RedirectToAction("LoginPage", "Home");
            }
                 
            var AllTenders = db.Tenders.Where(t => t.TenderStatus == "نشطة")
              .ToList();
            return View(AllTenders);
        }
        public IActionResult MyOffers()
        {
            
            var Offers = db.Bids.Where(o => o.User_Id == Convert.ToInt32(HttpContext.Session.GetInt32("ID")))
                .ToList();
            return View(Offers);


        }
        public IActionResult CreateOffer(int TenderId)
        {
            var Tender = db.Tenders

                .Where(t => t.TenderId == TenderId)
                
                .ToList();
            ViewBag.Tenders = Tender;
            HttpContext.Session.SetInt32("TenderID", TenderId);
            return View();
        }
        public IActionResult AddOffer(Bid model)
        {
            model.BidStatus = "قيد المراجعة";
            model.BidDate = DateTime.Now;
            model.User_Id = Convert.ToInt32(HttpContext.Session.GetInt32("ID"));
            model.Tender_Id = Convert.ToInt32(HttpContext.Session.GetInt32("TenderID"));
            db.Bids.Add(model);
            db.SaveChanges();
            var Tender = db.Tenders

               .Where(t => t.TenderId == Convert.ToInt32(HttpContext.Session.GetInt32("TenderID")))
               .ToList();
            ViewBag.Tenders = Tender;
            ViewData["message"] = "Done";
            return RedirectToAction("CreateOffer", new { TenderId = model.Tender_Id });
        }


    }
}
