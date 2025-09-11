using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.Models;
using System.Security.Claims;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] // Tüm yetkili kullanýcýlar eriþebilir
    public class WhoAmIController : ControllerBase
    {
        private readonly AppDbContext _context;
        public WhoAmIController(AppDbContext context) => _context = context;

        [HttpGet]
        public ActionResult<User> Get()
        {
            var sub = User.FindFirstValue("sub");
            if (sub is null || !Guid.TryParse(sub, out var userId))
                return Unauthorized("Kimlik bulunamadý.");

            var user = _context.Users.FirstOrDefault(u => u.Id == userId);
            if (user is null) return NotFound("Kullanýcý bulunamadý.");

            // Hassas alanlarý (þifre vs.) döndürmemek için DTO kullanmak daha güvenli olur.
            return Ok(new {
                user.Id,
                user.Username,
                user.FirstName,
                user.LastName,
                user.Email,
                user.Role,
                user.CreatedAt
            });
        }
    }
}