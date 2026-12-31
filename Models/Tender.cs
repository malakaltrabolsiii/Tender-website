using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TenderWebsite.Models
{
    public class Tender
    {
        [Key]
        public int TenderId { get; set; }

        [Required]
        [StringLength(50)]
        public string Title { get; set; }

        [Required]
        public string Description { get; set; }

        [Required]
        public string type { get; set; }


        [Required]
       
        public string TimeFrame { get; set; }

        public string TenderStatus { get; set; }

        public DateTime LastSendDate { get; set; }

        [ForeignKey("Users")]
        public int UserId { get; set; }
        public User Users { get; set; }

        

        public virtual ICollection<Bid> Bids { get; set; }
    }
}
