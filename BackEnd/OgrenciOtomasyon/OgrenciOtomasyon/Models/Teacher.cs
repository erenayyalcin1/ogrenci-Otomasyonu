namespace OgrenciOtomasyon.Models
{
    public class Teacher
    {
        public int Id { get; set; }                
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string Email { get; set; } = null!;  
        public string? Phone { get; set; }
        public string? Department { get; set; }
    }
}
