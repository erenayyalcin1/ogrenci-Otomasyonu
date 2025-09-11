using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OgrenciOtomasyon.Data;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : ControllerBase
    {
        private readonly AppDbContext _db;
        public SearchController(AppDbContext db) => _db = db;

        // GET /api/search?q=ali
        [HttpGet]
        [Authorize(Roles = "Admin,Teacher,Student")]
        public IActionResult Get([FromQuery] string? q, [FromQuery] int take = 10)
        {
            // Boşsa boş sonuç dön (tüm veriyi çekip şişirmeyelim)
            if (string.IsNullOrWhiteSpace(q))
            {
                return Ok(new
                {
                    students = Array.Empty<object>(),
                    courses = Array.Empty<object>(),
                    teachers = Array.Empty<object>()
                });
            }

            // PostgreSQL için case-insensitive arama: EF.Functions.ILike
            var like = $"%{q}%";

            // Öğrenciler: ad, soyad, numara
            var students = _db.Students
                .Where(s =>
                    EF.Functions.ILike(s.FirstName, like) ||
                    EF.Functions.ILike(s.LastName, like) ||
                    EF.Functions.ILike(s.Number, like))
                .OrderBy(s => s.LastName).ThenBy(s => s.FirstName)
                .Select(s => new
                {
                    s.Id,
                    s.Number,
                    s.FirstName,
                    s.LastName
                })
                .Take(take)
                .ToList();

            // Dersler: kod, ad, açıklama
            var courses = _db.Courses
                .Where(c =>
                    EF.Functions.ILike(c.Code, like) ||
                    EF.Functions.ILike(c.Name, like) ||
                    (c.Description != null && EF.Functions.ILike(c.Description, like)))
                .OrderBy(c => c.Code)
                .Select(c => new
                {
                    c.Id,
                    c.Code,
                    c.Name,
                    c.Description
                })
                .Take(take)
                .ToList();

            // Öğretmenler: Users tablosunda Role = "Teacher"
            var teachers = _db.Users
                .Where(u => u.Role == "Teacher" &&
                           (EF.Functions.ILike(u.Username, like) ||
                            EF.Functions.ILike(u.Email, like)))
                .OrderBy(u => u.Username)
                .Select(u => new
                {
                    u.Id,          // Guid ama sadece gösteriyoruz; yeni GUID üretmiyoruz
                    u.Username,
                    u.Email,
                    u.Role
                })
                .Take(take)
                .ToList();

            return Ok(new { students, courses, teachers });
        }
    }
}
