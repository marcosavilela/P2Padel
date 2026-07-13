using Microsoft.EntityFrameworkCore;
using P2Padel.Api.Entities;

namespace P2Padel.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
}
