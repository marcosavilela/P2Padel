namespace P2Padel.Api.Entities;

public class Athlete
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public Guid UserId { get; set; }

    public string? Cpf { get; set; }

    public string? Ranking { get; set; }

    public int? Level { get; set; }

    public string? Team { get; set; }

    public bool IsActive { get; set; } = true;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }

    // Navigation
    public virtual User? User { get; set; }
}