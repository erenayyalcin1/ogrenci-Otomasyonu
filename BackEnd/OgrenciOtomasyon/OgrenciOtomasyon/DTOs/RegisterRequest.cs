using System.ComponentModel.DataAnnotations;

namespace OgrenciOtomasyon.DTOs
{
    public class RegisterRequest
    {
        [Required, MinLength(3), MaxLength(32)]
        public string Username { get; set; } = string.Empty;

        [Required, MaxLength(32)]
        public string FirstName { get; set; } = string.Empty;

        [Required, MaxLength(32)]
        public string LastName { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(128)]
        public string Email { get; set; } = string.Empty;

        [Required, MinLength(6), MaxLength(64)]
        public string Password { get; set; } = string.Empty;
    }
}
