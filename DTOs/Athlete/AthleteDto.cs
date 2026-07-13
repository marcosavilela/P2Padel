namespace P2Padel.Api.DTOs.Athlete;

public class AthleteDto
{
    public Guid Id { get; set; }

    public Guid UserId { get; set; }

    public string? Cpf { get; set; }

    public string? Ranking { get; set; }

    public int? Level { get; set; }

    public string? Team { get; set; }

    public bool IsActive { get; set; }

    public DateTime CreatedAt { get; set; }
}

public class CreateAthleteRequest
{
    public string? Cpf { get; set; }

    public string? Team { get; set; }

    public int? Level { get; set; }
}

public class UpdateAthleteRequest
{
    public string? Cpf { get; set; }

    public string? Ranking { get; set; }

    public int? Level { get; set; }

    public string? Team { get; set; }
}