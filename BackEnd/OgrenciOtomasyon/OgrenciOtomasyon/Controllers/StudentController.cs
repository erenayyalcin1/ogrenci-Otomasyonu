using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;              // DbUpdateException için
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.Models;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public StudentsController(AppDbContext context) => _context = context;

        // ADMIN & TEACHER: Listele
        [HttpGet]
        [Authorize(Roles = "Admin,Teacher,Student")]
        public ActionResult<IEnumerable<Student>> GetAll()
        {
            var list = _context.Students.ToList();
            return Ok(list);
        }

        // ADMIN & TEACHER: Tek kaydı getir
        [HttpGet("{id:int}")]
        [Authorize(Roles = "Admin,Teacher")]
        public ActionResult<Student> Get(int id)
        {
            var student = _context.Students.FirstOrDefault(x => x.Id == id);
            if (student is null) return NotFound();
            return Ok(student);
        }

        // ADMIN & TEACHER: Yeni öğrenci ekle
        [HttpPost]
        [Authorize(Roles = "Admin,Teacher")]
        public ActionResult<Student> Post([FromBody] Student s)
        {
         
            try
            {
                _context.Students.Add(s);
                _context.SaveChanges();
                return CreatedAtAction(nameof(Get), new { id = s.Id }, s);
            }
            catch (DbUpdateException ex)
            {
                return Problem(statusCode: 400, detail: ex.GetBaseException().Message);
            }
        }

        // ADMIN & TEACHER: Güncelle
        [HttpPut("{id:int}")]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult Put(int id, [FromBody] Student s)
        {
            var student = _context.Students.FirstOrDefault(x => x.Id == id);
            if (student is null) return NotFound();

            // sadece değiştirilebilir alanlar
            student.Number = s.Number;
            student.FirstName = s.FirstName;
            student.LastName = s.LastName;

            try
            {
                _context.SaveChanges();
                return NoContent();
            }
            catch (DbUpdateException ex)
            {
                return Problem(statusCode: 400, detail: ex.GetBaseException().Message);
            }
        }

        // ADMIN & TEACHER: Sil
        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult Delete(int id)
        {
            var student = _context.Students.FirstOrDefault(x => x.Id == id);
            if (student is null) return NotFound();

            _context.Students.Remove(student);
            try
            {
                _context.SaveChanges();
                return NoContent();
            }
            catch (DbUpdateException ex)
            {
                return Problem(statusCode: 400, detail: ex.GetBaseException().Message);
            }
        }

        // STUDENT: Sadece kendi kaydını getir (/api/students/me)
        [HttpGet("me")]
        [Authorize(Roles = "Student")]
        public ActionResult<Student> Me()
        {
            // JWT'teki "sub" claim'i => Users.Id (Guid)
            var sub = User.FindFirstValue("sub");
            if (sub is null || !Guid.TryParse(sub, out var userId))
                return Unauthorized("Kimlik bulunamadı.");

            var student = _context.Students.FirstOrDefault(s => s.UserId == userId);
            if (student is null) return NotFound("Bu kullanıcıya bağlı öğrenci kaydı yok.");

            return Ok(student);
        }
    }
}
