using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;   // DbUpdateException için
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.Models;
using System.Collections.Generic;
using System.Linq;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TeachersController : ControllerBase
    {
        private readonly AppDbContext _context;
        public TeachersController(AppDbContext context) => _context = context;

        // --- ADMIN: Tüm öğretmenleri listele ---
        [HttpGet]
        [Authorize(Roles = "Admin,Teacher,Student")]
        public ActionResult<IEnumerable<Teacher>> GetAll()
        {
            var list = _context.Teachers.ToList();
            return Ok(list);
        }

        // --- ADMIN: Tek öğretmen ---
        [HttpGet("{id:int}")]
        [Authorize(Roles = "Admin")]
        public ActionResult<Teacher> Get(int id)
        {
            var teacher = _context.Teachers.FirstOrDefault(x => x.Id == id);
            if (teacher is null) return NotFound();
            return Ok(teacher);
        }

        // --- ADMIN: Yeni öğretmen ekle ---
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public ActionResult<Teacher> Post([FromBody] Teacher t)
        {
            if (string.IsNullOrWhiteSpace(t.FirstName) || string.IsNullOrWhiteSpace(t.LastName))
                return BadRequest("FirstName ve LastName zorunludur.");

            // Email tekil olsun
            if (_context.Teachers.Any(x => x.Email == t.Email))
                return Conflict("Bu email zaten kayıtlı.");

            try
            {
                _context.Teachers.Add(t);
                _context.SaveChanges();
                return CreatedAtAction(nameof(Get), new { id = t.Id }, t);
            }
            catch (DbUpdateException ex)
            {
                return Problem(statusCode: 400, detail: ex.GetBaseException().Message);
            }
        }

        // --- ADMIN: Güncelle ---
        [HttpPut("{id:int}")]
        [Authorize(Roles = "Admin")]
        public IActionResult Put(int id, [FromBody] Teacher t)
        {
            var current = _context.Teachers.FirstOrDefault(x => x.Id == id);
            if (current is null) return NotFound();

            // Email değişirse çakışma kontrolü
            if (!string.Equals(current.Email, t.Email) &&
                _context.Teachers.Any(x => x.Email == t.Email))
                return Conflict("Bu email zaten kayıtlı.");

            current.FirstName = t.FirstName;
            current.LastName = t.LastName;
            current.Email = t.Email;
            current.Phone = t.Phone;
            current.Department = t.Department;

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

        // --- ADMIN: Sil ---
        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin")]
        public IActionResult Delete(int id)
        {
            var t = _context.Teachers.FirstOrDefault(x => x.Id == id);
            if (t is null) return NotFound();

            _context.Teachers.Remove(t);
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
