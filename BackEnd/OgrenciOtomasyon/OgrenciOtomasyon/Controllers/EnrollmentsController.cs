using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.Models;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EnrollmentsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public EnrollmentsController(AppDbContext db) => _db = db;

        
        public record EnrollRequest(int StudentId, int CourseId);

        [HttpPost]
        [Authorize(Roles = "Admin,Teacher")]
        public ActionResult Post([FromBody] EnrollRequest req)
        {
            // Varlık kontrolleri
            var studentExists = _db.Students.Any(s => s.Id == req.StudentId);
            if (!studentExists) return BadRequest("Geçersiz StudentId.");

            var courseExists = _db.Courses.Any(c => c.Id == req.CourseId);
            if (!courseExists) return BadRequest("Geçersiz CourseId.");

            // Aynı derse ikinci kez yazdırma
            var dup = _db.Enrollments.Any(e => e.StudentId == req.StudentId && e.CourseId == req.CourseId);
            if (dup) return Conflict("Öğrenci bu derse zaten kayıtlı.");

            _db.Enrollments.Add(new Enrollment { StudentId = req.StudentId, CourseId = req.CourseId });
            _db.SaveChanges();
            return Created(string.Empty, null); // 201 (detay dönmek istersen CreatedAtAction ile id dönebilirsin)
        }

        
        public record StudentBrief(int Id, string Number, string FirstName, string LastName);

        [HttpGet("course/{courseId:int}/students")]
        [Authorize(Roles = "Admin,Teacher")]
        public ActionResult<IEnumerable<StudentBrief>> GetStudentsOfCourse(int courseId)
        {
            var exists = _db.Courses.Any(c => c.Id == courseId);
            if (!exists) return NotFound("Ders bulunamadı.");

            var students = (from e in _db.Enrollments
                            join s in _db.Students on e.StudentId equals s.Id
                            where e.CourseId == courseId
                            orderby s.LastName, s.FirstName
                            select new StudentBrief(s.Id, s.Number, s.FirstName, s.LastName))
                           .ToList();
            return Ok(students);
        }

        
        public record CourseBrief(int Id, string Code, string Name);

        [HttpGet("student/{studentId:int}/courses")]
        [Authorize(Roles = "Admin,Teacher")]
        public ActionResult<IEnumerable<CourseBrief>> GetCoursesOfStudent(int studentId)
        {
            var exists = _db.Students.Any(s => s.Id == studentId);
            if (!exists) return NotFound("Öğrenci bulunamadı.");

            var courses = (from e in _db.Enrollments
                           join c in _db.Courses on e.CourseId equals c.Id
                           where e.StudentId == studentId
                           orderby c.Code
                           select new CourseBrief(c.Id, c.Code, c.Name))
                          .ToList();
            return Ok(courses);
        }

       
        [HttpGet("me/courses")]
        [Authorize(Roles = "Student")]
        public ActionResult<IEnumerable<CourseBrief>> GetMyCourses()
        {
            var sub = User.FindFirstValue("sub");
            if (sub is null || !Guid.TryParse(sub, out var userId))
                return Unauthorized("Kimlik bulunamadı.");

            var me = _db.Students.FirstOrDefault(s => s.UserId == userId);
            if (me is null) return NotFound("Bu kullanıcıya bağlı öğrenci kaydı yok.");

            var courses = (from e in _db.Enrollments
                           join c in _db.Courses on e.CourseId equals c.Id
                           where e.StudentId == me.Id
                           orderby c.Code
                           select new CourseBrief(c.Id, c.Code, c.Name))
                          .ToList();
            return Ok(courses);
        }

        
        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult Delete(int id)
        {
            var e = _db.Enrollments.FirstOrDefault(x => x.Id == id);
            if (e is null) return NotFound();

            _db.Enrollments.Remove(e);
            _db.SaveChanges();
            return NoContent();
        }

        
        [HttpDelete]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult DeleteByPair([FromQuery] int studentId, [FromQuery] int courseId)
        {
            var e = _db.Enrollments.FirstOrDefault(x => x.StudentId == studentId && x.CourseId == courseId);
            if (e is null) return NotFound();

            _db.Enrollments.Remove(e);
            _db.SaveChanges();
            return NoContent();
        }
    }
}
