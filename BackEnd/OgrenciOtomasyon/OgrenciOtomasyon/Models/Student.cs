namespace OgrenciOtomasyon.Models
{
    public class Student
    {
        public int Id { get; set; }
        public string Number { get; set; } = default!;
        public string FirstName { get; set; } = default!;
        public string LastName { get; set; } = default!;
       //TODO sil bu satiri 
        //  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public Guid? UserId { get; set; }            // Users tablosundaki PK (Guid)
        public User? User { get; set; }             // navigation (opsiyonel)
    }
}
