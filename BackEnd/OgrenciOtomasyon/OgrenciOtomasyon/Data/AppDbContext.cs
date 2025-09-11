using Microsoft.EntityFrameworkCore;
using OgrenciOtomasyon.Models;

namespace OgrenciOtomasyon.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> opt) : base(opt) { }

        // Tablolar
        public DbSet<Student> Students => Set<Student>();
        public DbSet<User> Users => Set<User>();
        public DbSet<Course> Courses => Set<Course>();   // <-- eklendi


        public DbSet<Teacher> Teachers => Set<Teacher>();

        public DbSet<Enrollment> Enrollments => Set<Enrollment>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User: Username & Email benzersiz
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // Student: Number & UserId benzersiz
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.Number)
                .IsUnique();

            modelBuilder.Entity<Student>()
                .HasIndex(s => s.UserId)
                .IsUnique();

            modelBuilder.Entity<Student>()
                .HasOne(s => s.User)
                .WithMany() // şimdilik Users -> Students koleksiyonu yok
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Course: Code benzersiz
            modelBuilder.Entity<Course>()
                .HasIndex(c => c.Code)
                .IsUnique();




            // Enrollment: (StudentId, CourseId) tekil olsun (aynı derse iki kez yazılamaz)
            modelBuilder.Entity<Enrollment>()
                .HasIndex(e => new { e.StudentId, e.CourseId })
                .IsUnique();

            // FK: Enrollment.StudentId -> Students(Id)
            modelBuilder.Entity<Enrollment>()
                .HasOne<Student>()
                .WithMany() // şimdilik Student tarafında koleksiyon tutmuyoruz
                .HasForeignKey(e => e.StudentId)
                .OnDelete(DeleteBehavior.Cascade);

            // FK: Enrollment.CourseId -> Courses(Id)
            modelBuilder.Entity<Enrollment>()
                .HasOne<Course>()
                .WithMany() // şimdilik Course tarafında koleksiyon tutmuyoruz
                .HasForeignKey(e => e.CourseId)
                .OnDelete(DeleteBehavior.Cascade);

          
            modelBuilder.Entity<Teacher>()
                .HasIndex(t => t.Email)
                .IsUnique();

            modelBuilder.Entity<Teacher>()
                .Property(t => t.FirstName).IsRequired();

            modelBuilder.Entity<Teacher>()
                .Property(t => t.LastName).IsRequired();

            modelBuilder.Entity<Teacher>()
                .Property(t => t.Email).IsRequired();

        }
    }
}
