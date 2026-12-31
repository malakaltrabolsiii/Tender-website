using System.ComponentModel.DataAnnotations;

namespace TenderWebsite.Models
{
    public class User
    {
        [Key]
        public int UserId { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; }

        [Required]
        [StringLength(50)]
        public string Email { get; set; }

        [Required]
        [StringLength(15)]
        public string Password { get; set; }

        [Required]
        [StringLength(10)]
        public string Phone { get; set; }


       

        [Required]
        [StringLength(15)]
        public string UserType { get; set; }


      

        public virtual ICollection<Bid> Bids { get; set; }
    }
}
