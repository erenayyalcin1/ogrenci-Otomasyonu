namespace OgrenciOtomasyon.Models
{
    public class Enrollment
    {
        public int Id { get; set; }          // identity (tekil PK)
        public int StudentId { get; set; }   // FK -> Students(Id)
        public int CourseId { get; set; }   // FK -> Courses(Id)

        public Student? Student { get; set; }
        public Course? Course { get; set; }
    }
}
