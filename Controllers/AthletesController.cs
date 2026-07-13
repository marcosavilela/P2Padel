using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using P2Padel.Api.DTOs.Athlete;
using P2Padel.Api.Repositories;
using P2Padel.Api.Entities;
using P2Padel.Api.Exceptions;
using System.Security.Claims;

namespace P2Padel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AthletesController : ControllerBase
{
    private readonly IRepository<Athlete> _athleteRepository;
    private readonly AppDbContext _context;
    private readonly ILogger<AthletesController> _logger;

    public AthletesController(
        IRepository<Athlete> athleteRepository,
        AppDbContext context,
        ILogger<AthletesController> logger)
    {
        _athleteRepository = athleteRepository;
        _context = context;
        _logger = logger;
    }

    /// <summary>
    /// Get all athletes
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<AthleteDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var athletes = await _athleteRepository.GetAllAsync();
        var athleteDtos = athletes.Select(MapToDto).ToList();
        return Ok(athleteDtos);
    }

    /// <summary>
    /// Get athlete by ID
    /// </summary>
    [HttpGet("{id}")]
    [ProducesResponseType(typeof(AthleteDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(Guid id)
    {
        var athlete = await _athleteRepository.GetByIdAsync(id);
        if (athlete == null)
        {
            throw new NotFoundException($"Atleta com ID {id} não encontrado");
        }

        return Ok(MapToDto(athlete));
    }

    /// <summary>
    /// Create a new athlete
    /// </summary>
    [HttpPost]
    [ProducesResponseType(typeof(AthleteDto), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status422UnprocessableEntity)]
    public async Task<IActionResult> Create([FromBody] CreateAthleteRequest request)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (!Guid.TryParse(userId, out var userGuid))
        {
            return Unauthorized();
        }

        var athlete = new Athlete
        {
            UserId = userGuid,
            Cpf = request.Cpf,
            Team = request.Team,
            Level = request.Level,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        await _athleteRepository.AddAsync(athlete);
        _logger.LogInformation("Athlete created: {AthleteId}", athlete.Id);

        return CreatedAtAction(nameof(GetById), new { id = athlete.Id }, MapToDto(athlete));
    }

    /// <summary>
    /// Update athlete
    /// </summary>
    [HttpPut("{id}")]
    [ProducesResponseType(typeof(AthleteDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateAthleteRequest request)
    {
        var athlete = await _athleteRepository.GetByIdAsync(id);
        if (athlete == null)
        {
            throw new NotFoundException($"Atleta com ID {id} não encontrado");
        }

        athlete.Cpf = request.Cpf ?? athlete.Cpf;
        athlete.Ranking = request.Ranking ?? athlete.Ranking;
        athlete.Level = request.Level ?? athlete.Level;
        athlete.Team = request.Team ?? athlete.Team;
        athlete.UpdatedAt = DateTime.UtcNow;

        await _athleteRepository.UpdateAsync(athlete);
        _logger.LogInformation("Athlete updated: {AthleteId}", athlete.Id);

        return Ok(MapToDto(athlete));
    }

    /// <summary>
    /// Delete athlete
    /// </summary>
    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(Guid id)
    {
        var athlete = await _athleteRepository.GetByIdAsync(id);
        if (athlete == null)
        {
            throw new NotFoundException($"Atleta com ID {id} não encontrado");
        }

        await _athleteRepository.DeleteAsync(id);
        _logger.LogInformation("Athlete deleted: {AthleteId}", id);

        return NoContent();
    }

    private AthleteDto MapToDto(Athlete athlete)
    {
        return new AthleteDto
        {
            Id = athlete.Id,
            UserId = athlete.UserId,
            Cpf = athlete.Cpf,
            Ranking = athlete.Ranking,
            Level = athlete.Level,
            Team = athlete.Team,
            IsActive = athlete.IsActive,
            CreatedAt = athlete.CreatedAt
        };
    }
}

public class AppDbContext { }
