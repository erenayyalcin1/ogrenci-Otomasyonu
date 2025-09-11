using System.ComponentModel.DataAnnotations;

namespace OgrenciOtomasyon.Models
{
    public class User
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required, MinLength(3), MaxLength(32)]
        public string Username { get; set; } = string.Empty;

        [Required, MaxLength(32)]
        public string FirstName { get; set; } = string.Empty;

        [Required, MaxLength(32)]
        public string LastName { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(128)]
        public string Email { get; set; } = string.Empty;

        // Parola düz metin saklanmaz → Hash + Salt
        [Required]
        public byte[] PasswordHash { get; set; } = Array.Empty<byte>();

        [Required]
        public byte[] PasswordSalt { get; set; } = Array.Empty<byte>();

        [MaxLength(16)]
        public string Role { get; set; } = "Student"; // Admin, Teacher, Student

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
