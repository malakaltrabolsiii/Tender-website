using Microsoft.EntityFrameworkCore;

namespace TenderWebsite.Models
{
    public class TenderDbContext : DbContext
    {
        public TenderDbContext(DbContextOptions<TenderDbContext> options)
       : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Bid> Bids { get; set; }
        public DbSet<Tender> Tenders { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

            base.OnModelCreating(modelBuilder);


            modelBuilder.Entity<Bid>()
       .HasOne(b => b.User)
       .WithMany(u => u.Bids) 
       .HasForeignKey(b => b.User_Id) 
       .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Bid>()
     .HasOne(b => b.Tenders)
     .WithMany(u => u.Bids)
     .HasForeignKey(b => b.Tender_Id)
     .OnDelete(DeleteBehavior.Restrict);

        }
    }
}