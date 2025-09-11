using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OgrenciOtomasyon.Data;
using OgrenciOtomasyon.DTOs;
using OgrenciOtomasyon.Models;
using OgrenciOtomasyon.Services;

namespace OgrenciOtomasyon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly JwtService _jwt;

        public AuthController(AppDbContext db, JwtService jwt)
        {
            _db = db;
            _jwt = jwt;
        }

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponse>> Register([FromBody] RegisterRequest req)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var exists = await _db.Users.AnyAsync(u => u.Username == req.Username || u.Email == req.Email);
            if (exists) return Conflict("Username veya Email zaten kullanılıyor.");

            PasswordService.CreatePasswordHash(req.Password, out var hash, out var salt);

            var user = new User
            {
                Username = req.Username,
                Email = req.Email,
                FirstName = req.FirstName,
                LastName = req.LastName,
                PasswordHash = hash,
                PasswordSalt = salt,
                Role = "Student"
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            var (token, exp) = _jwt.CreateToken(user);
            return Ok(new AuthResponse { Token = token, ExpiresAt = exp, Username = user.Username, Role = user.Role });
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest req)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var user = await _db.Users.FirstOrDefaultAsync(u =>
                u.Username == req.UsernameOrEmail || u.Email == req.UsernameOrEmail);

            if (user is null) return Unauthorized("Kullanıcı bulunamadı.");

            var ok = PasswordService.VerifyPassword(req.Password, user.PasswordHash, user.PasswordSalt);
            if (!ok) return Unauthorized("Parola hatalı.");

            var (token, exp) = _jwt.CreateToken(user);
            return Ok(new AuthResponse { Token = token, ExpiresAt = exp, Username = user.Username, Role = user.Role });
        }
    }
}
