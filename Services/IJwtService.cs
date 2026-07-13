using P2Padel.Api.Entities;

namespace P2Padel.Api.Services;

public interface IJwtService
{
    string Generate(User user);

    DateTime GetExpirationTime();
}