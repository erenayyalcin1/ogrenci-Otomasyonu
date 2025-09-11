namespace OgrenciOtomasyon.Models
{

    public enum CourseStatus
    {
        NotStarted,  // henüz başlamadı
        InProgress,  // ders başladı
        Finished     // ders bitti
    }

    public class Course
    {
        public int Id { get; set; }                 // int, identity
        public string Code { get; set; } = default!; // ör: CS101 (benzersiz)
        public string Name { get; set; } = default!; // ör: Programlamaya Giriş
        public string? Description { get; set; }     // opsiyonel
        
        public CourseStatus Status { get; set; } = CourseStatus.NotStarted;


    }
}
