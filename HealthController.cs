using Microsoft.AspNetCore.Mvc;

namespace P2Padel.Api.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "OK",
            serverTime = DateTime.UtcNow
        });
    }
}
