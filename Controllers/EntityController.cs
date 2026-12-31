using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TenderWebsite.Models;

namespace TenderWebsite.Controllers
{
    public class EntityController : Controller
    {
        TenderDbContext db;
        public EntityController(TenderDbContext context)
        {
            db = context;
        }
        public IActionResult LogOut()
        {
            HttpContext.Session.Remove("ID");
            return RedirectToAction("LoginPage", "Home");
        }
        public async Task<IActionResult> EntityDashboard()
        {
            int? userId = HttpContext.Session.GetInt32("ID");

            if (!userId.HasValue || userId.Value == 0)
            {
                return RedirectToAction("LoginPage", "Home");
            }

            // تحديث حالة المناقصات المنتهية عند دخول الصفحة
            var expiredTenders = await db.Tenders
                .Where(t => t.TenderStatus != "منتهية" && t.LastSendDate < DateTime.Now)
                .ToListAsync();

            foreach (var tender in expiredTenders)
            {
                tender.TenderStatus = "منتهية";
                db.Tenders.Update(tender);
            }

            await db.SaveChangesAsync();

            // الآن نحسب الأعداد بعد التحديث
            int activeCount = await db.Tenders
                      .Where(t => t.UserId == Convert.ToInt32(HttpContext.Session.GetInt32("ID")) && t.TenderStatus == "نشطة") // أو "Active" حسب DB
                      .CountAsync();

            
            

            int inactiveCount = await db.Tenders
                     .Where(t => t.UserId == Convert.ToInt32(HttpContext.Session.GetInt32("ID")) && t.TenderStatus == "منتهية") 
                     .CountAsync();

            // تمرير العدد إلى View
            ViewBag.ActiveTendersCount = activeCount;
            ViewBag.inActiveTendersCount = inactiveCount;
            return View();
        }
        public IActionResult MyTenders()

        {
           
           
  

            var Tenders = db.Tenders.Where(t => t.UserId == Convert.ToInt32(HttpContext.Session.GetInt32("ID")))
                 .ToList();
            
            return View(Tenders);
          
        }
        public IActionResult CreateTender()
        {
            return View();
        }

        [HttpPost]
        public IActionResult AddTender(Tender model)
        {
            model.TenderStatus = "نشطة";
            model.UserId =Convert.ToInt32( HttpContext.Session.GetInt32("ID"));
            db.Tenders.Add(model);
            db.SaveChanges();
            ViewData["message"] = "Done";
            return View("CreateTender");
        }

        [HttpGet]
        public IActionResult rejectOffer(int BidId)
        {
            var offer = db.Bids.FirstOrDefault(o=>o.BidId == BidId);
            if (offer != null) 
            {
                offer.BidStatus = "مرفوض";
                db.SaveChanges();
             
            }
            return RedirectToAction("ShowOffers", new { TenderId = offer.Tender_Id });
        }

        [HttpGet]
        public IActionResult acceptOffer(int BidId)
        {
            var offer = db.Bids.FirstOrDefault(o => o.BidId == BidId);
            if (offer != null)
            {
                offer.BidStatus = "مقبول";
                db.SaveChanges();

            }
            return RedirectToAction("ShowOffers", new { TenderId = offer.Tender_Id });
        }

        public IActionResult ShowOffers(int TenderId)
        {
            var bids = db.Bids
      .Include(b => b.User) // هذا سيجلب بيانات المستخدم المرتبط بكل عرض
      .Where(b => b.Tender_Id == TenderId)
      .ToList();

            return View(bids);
        }
    }
}
