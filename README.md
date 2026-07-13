# P2Padel API

Professional ASP.NET Core 9 Web API for P2Padel application.

## Features

- ✅ ASP.NET Core 9
- ✅ PostgreSQL with Entity Framework Core
- ✅ JWT Authentication
- ✅ Swagger/OpenAPI Documentation
- ✅ FluentValidation
- ✅ BCrypt Password Hashing
- ✅ Repository Pattern
- ✅ Dependency Injection
- ✅ Global Exception Handling
- ✅ Docker Support
- ✅ Clean Architecture

## Prerequisites

- .NET 9 SDK
- PostgreSQL 16+
- Docker & Docker Compose (optional)

## Project Structure

```
P2Padel.Api/
├── Controllers/          # API endpoints
├── Services/            # Business logic
├── Repositories/        # Data access layer
├── DTOs/               # Data transfer objects
├── Entities/           # Domain models
├── Data/               # Database context
├── Validators/         # FluentValidation rules
├── Middleware/         # Custom middleware
├── Exceptions/         # Custom exceptions
├── Program.cs          # Application startup
└── appsettings.json    # Configuration
```

## Getting Started

### Using Docker Compose (Recommended)

```bash
# Build and run containers
docker-compose up -d

# API will be available at http://localhost:5000
# Swagger at http://localhost:5000/swagger
```

### Local Development

1. **Install dependencies:**
   ```bash
   dotnet restore
   ```

2. **Configure PostgreSQL connection:**
   - Update `appsettings.json` with your PostgreSQL connection string

3. **Run migrations:**
   ```bash
   dotnet ef database update
   ```

4. **Run the application:**
   ```bash
   dotnet run
   ```

API will be available at `https://localhost:5001`
Swagger documentation at `https://localhost:5001/swagger`

## API Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "Senha@123",
  "phone": "(11) 98765-4321"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresAt": "2024-07-14T15:58:10Z",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "João Silva",
    "email": "joao@example.com",
    "phone": "(11) 98765-4321"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "Senha@123"
}
```

### Athletes (Protected - Requires Authentication)

#### Get All Athletes
```http
GET /api/athletes
Authorization: Bearer <token>
```

#### Get Athlete by ID
```http
GET /api/athletes/{id}
Authorization: Bearer <token>
```

#### Create Athlete
```http
POST /api/athletes
Authorization: Bearer <token>
Content-Type: application/json

{
  "cpf": "123.456.789-00",
  "team": "Team A",
  "level": 3
}
```

#### Update Athlete
```http
PUT /api/athletes/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "cpf": "123.456.789-00",
  "ranking": "A1",
  "level": 4,
  "team": "Team B"
}
```

#### Delete Athlete
```http
DELETE /api/athletes/{id}
Authorization: Bearer <token>
```

## Validation Rules

### Register Request
- **Name:** Required, 3-100 characters
- **Email:** Required, valid email format, unique
- **Password:** Required, minimum 6 characters, at least one uppercase, one lowercase, one number
- **Phone:** Optional, valid phone format

### Login Request
- **Email:** Required, valid email format
- **Password:** Required

## Configuration

### JWT Settings (appsettings.json)
```json
"Jwt": {
  "Key": "Your-Secret-Key-Min-32-Characters",
  "Issuer": "P2Padel.Api",
  "Audience": "P2Padel.Client",
  "ExpirationMinutes": 60
}
```

### Database Connection
```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=p2padel;Username=postgres;Password=postgres"
}
```

## Database Migrations

### Create Migration
```bash
dotnet ef migrations add MigrationName
```

### Apply Migrations
```bash
dotnet ef database update
```

### Revert Migration
```bash
dotnet ef database update PreviousMigrationName
```

## Error Handling

All errors follow a consistent format:

```json
{
  "message": "Error description",
  "timestamp": "2024-07-13T15:58:10Z",
  "errors": {
    "fieldName": ["Error message 1", "Error message 2"]
  }
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (e.g., duplicate email)
- `422` - Unprocessable Entity (validation error)
- `500` - Internal Server Error

## Security

- Passwords are hashed using BCrypt
- JWT tokens expire after configured time
- All sensitive endpoints require authentication
- CORS is configured for development
- HTTP redirected to HTTPS in production

## Logging

Application uses structured logging with different levels:
- Information: API requests, user actions
- Warning: Failed login attempts, suspicious activity
- Error: Exceptions and system errors
- Debug: Detailed debugging information

## Development

### Hot Reload
```bash
dotnet watch run
```

### Run Tests
```bash
dotnet test
```

## Production Deployment

1. **Build Docker image:**
   ```bash
   docker build -t p2padel-api:latest .
   ```

2. **Run with Docker:**
   ```bash
   docker run -p 5000:5000 \
     -e ConnectionStrings__DefaultConnection="your-connection-string" \
     -e Jwt__Key="your-secret-key" \
     p2padel-api:latest
   ```

3. **Environment Variables:**
   - `ASPNETCORE_ENVIRONMENT`: Development/Production
   - `ConnectionStrings__DefaultConnection`: Database connection string
   - `Jwt__Key`: JWT secret key
   - `Jwt__Issuer`: JWT issuer
   - `Jwt__Audience`: JWT audience

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests
4. Submit a pull request

## License

MIT License

## Support

For issues and questions, please create an issue on GitHub.
