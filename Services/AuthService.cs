using P2Padel.Api.DTOs.Auth;
using P2Padel.Api.Entities;
using P2Padel.Api.Repositories;
using P2Padel.Api.Exceptions;
using BCrypt.Net;

namespace P2Padel.Api.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IJwtService _jwtService;
    private readonly ILogger<AuthService> _logger;

    public AuthService(IUserRepository userRepository, IJwtService jwtService, ILogger<AuthService> logger)
    {
        _userRepository = userRepository;
        _jwtService = jwtService;
        _logger = logger;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        // Check if email already exists
        var existingUser = await _userRepository.GetByEmailAsync(request.Email);
        if (existingUser != null)
        {
            _logger.LogWarning("Registration attempt with existing email: {Email}", request.Email);
            throw new DuplicateEmailException("Email já cadastrado");
        }

        // Hash password
        var passwordHash = BCrypt.HashPassword(request.Password);

        // Create new user
        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = request.Name,
            Email = request.Email,
            PasswordHash = passwordHash,
            Phone = request.Phone ?? string.Empty,
            Active = true,
            CreatedAt = DateTime.UtcNow
        };

        // Save to database
        await _userRepository.AddAsync(user);

        _logger.LogInformation("User registered successfully: {Email}", user.Email);

        // Generate token
        return GenerateAuthResponse(user);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        // Find user by email
        var user = await _userRepository.GetByEmailAsync(request.Email);
        if (user == null)
        {
            _logger.LogWarning("Login attempt with non-existent email: {Email}", request.Email);
            throw new InvalidCredentialsException("Email ou senha inválidos");
        }

        // Verify password
        if (!BCrypt.Verify(request.Password, user.PasswordHash))
        {
            _logger.LogWarning("Failed login attempt for user: {Email}", user.Email);
            throw new InvalidCredentialsException("Email ou senha inválidos");
        }

        if (!user.Active)
        {
            _logger.LogWarning("Login attempt from inactive user: {Email}", user.Email);
            throw new InvalidOperationException("Usuário inativo");
        }

        _logger.LogInformation("User logged in successfully: {Email}", user.Email);

        // Generate token
        return GenerateAuthResponse(user);
    }

    private AuthResponse GenerateAuthResponse(User user)
    {
        var token = _jwtService.Generate(user);
        var expiresAt = _jwtService.GetExpirationTime();

        return new AuthResponse
        {
            Token = token,
            ExpiresAt = expiresAt,
            User = new UserDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Phone = user.Phone
            }
        };
    }
}