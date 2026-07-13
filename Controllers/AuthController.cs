using Microsoft.AspNetCore.Mvc;
using P2Padel.Api.Data;
using P2Padel.Api.Dtos;
using P2Padel.Api.Entities;
using P2Padel.Api.Services;
using BCrypt.Net;

namespace P2Padel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IJwtService _jwtService;

    public AuthController(AppDbContext context, IJwtService jwtService)
    {
        _context = context;
        _jwtService = jwtService;
    }

    /// <summary>
    /// Register a new user
    /// </summary>
    /// <param name="request">User registration data</param>
    /// <returns>Success or error message</returns>
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        // Verifica se email existe
        var existingUser = _context.Users.FirstOrDefault(u => u.Email == request.Email);
        if (existingUser != null)
        {
            return BadRequest(new { message = "Email já cadastrado" });
        }

        // Hash da senha com BCrypt
        var hashedPassword = BCrypt.Net.BCrypt.HashPassword(request.Password);

        // Cria novo usuário
        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = request.Name,
            Email = request.Email,
            PasswordHash = hashedPassword,
            Active = true,
            CreatedAt = DateTime.UtcNow
        };

        // Salva no banco
        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Usuário registrado com sucesso" });
    }

    /// <summary>
    /// Login user and generate JWT token
    /// </summary>
    /// <param name="request">User login credentials</param>
    /// <returns>JWT token, name and profile</returns>
    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        // Busca email no banco
        var user = _context.Users.FirstOrDefault(u => u.Email == request.Email);
        if (user == null)
        {
            return Unauthorized(new { message = "Email ou senha inválidos" });
        }

        // Verifica senha com BCrypt
        if (!BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Email ou senha inválidos" });
        }

        // Gera JWT
        var token = _jwtService.Generate(user);

        // Retorna resposta com token
        var response = new LoginResponse
        {
            Token = token,
            Name = user.Name,
            Profile = "Administrador" // TODO: Implementar roles/profiles
        };

        return Ok(response);
    }
}
