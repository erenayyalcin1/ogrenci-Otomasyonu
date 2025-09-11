using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;        
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.Models;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;       

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CoursesController(AppDbContext context) => _context = context;

        // Tüm roller görebilsin (Admin, Teacher, Student)
        [HttpGet]
        [Authorize(Roles = "Admin,Teacher,Student")]
        public ActionResult<IEnumerable<Course>> GetAll()
        {
            var list = _context.Courses
                               .OrderBy(c => c.Code)
                               .ToList();
            return Ok(list);
        }

        // Tek kurs
        [HttpGet("{id:int}")]
        [Authorize(Roles = "Admin,Teacher,Student")]
        public ActionResult<Course> Get(int id)
        {
            var c = _context.Courses.FirstOrDefault(x => x.Id == id);
            return c is null ? NotFound() : Ok(c);
        }

        // Ekleme: yalnız Admin
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public ActionResult<Course> Post([FromBody] Course c)
        {
            // Id int identity -> istemci Id göndermez.
            if (string.IsNullOrWhiteSpace(c.Code) || string.IsNullOrWhiteSpace(c.Name))
                return BadRequest("Code ve Name zorunludur.");

            // Code tekil olsun
            if (_context.Courses.Any(x => x.Code == c.Code))
                return Conflict("Bu ders kodu zaten kayıtlı.");

            try
            {
                _context.Courses.Add(c);
                _context.SaveChanges();
                return CreatedAtAction(nameof(Get), new { id = c.Id }, c);
            }
            catch (DbUpdateException ex)
            {
                return Problem(statusCode: 400, detail: ex.GetBaseException().Message);
            }
        }

        // Güncelleme: Admin & Teacher
        [HttpPut("{id:int}")]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult Put(int id, [FromBody] Course c)
        {
            var current = _context.Courses.FirstOrDefault(x => x.Id == id);
            if (current is null) return NotFound();

            if (string.IsNullOrWhiteSpace(c.Code) || string.IsNullOrWhiteSpace(c.Name))
                return BadRequest("Code ve Name zorunludur.");

            // Code değişiyorsa çakışma kontrolü
            if (!string.Equals(current.Code, c.Code) &&
                _context.Courses.Any(x => x.Code == c.Code))
                return Conflict("Bu ders kodu zaten kayıtlı.");

            current.Code = c.Code;
            current.Name = c.Name;
            current.Description = c.Description;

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

        // Silme: yalnız Admin
        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin")]
        public IActionResult Delete(int id)
        {
            var c = _context.Courses.FirstOrDefault(x => x.Id == id);
            if (c is null) return NotFound();

            _context.Courses.Remove(c);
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

        
        public record UpdateStatusRequest(
            [property: JsonConverter(typeof(JsonStringEnumConverter))]
            CourseStatus Status
        );

        
        [HttpPut("{id:int}/status")]
        [Authorize(Roles = "Admin,Teacher")]
        public IActionResult UpdateStatus(int id, [FromBody] UpdateStatusRequest req)
        {
            var c = _context.Courses.FirstOrDefault(x => x.Id == id);
            if (c is null) return NotFound("Ders bulunamadı.");

            c.Status = req.Status;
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
    }
}
