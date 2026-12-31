using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TenderWebsite.Models
{
    public class Bid
    {
        [Key]
        public int BidId { get; set; }


        [Required]
        public string TechnicalDescription { get; set; }

        [Required]

        public string Price { get; set; }

        [Required]

        public string TimeFrame { get; set; }

        [Required]

        public DateTime BidDate { get; set; }

        [StringLength(15)]
        public string BidStatus { get; set; }


     
        public int User_Id { get; set; }
        public virtual User User { get; set; }

      
        public int Tender_Id { get; set; }
        public virtual Tender Tenders { get; set; }

       
    }
}
