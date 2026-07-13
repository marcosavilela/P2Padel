using System.Net;
using System.Text.Json;
using FluentValidation;
using P2Padel.Api.Exceptions;

namespace P2Padel.Api.Middleware;

public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionMiddleware> _logger;

    public ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unhandled exception occurred");
            await HandleExceptionAsync(context, ex);
        }
    }

    private static Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        context.Response.ContentType = "application/json";

        var response = new ErrorResponse
        {
            Message = exception.Message,
            Timestamp = DateTime.UtcNow
        };

        switch (exception)
        {
            case ValidationException validationException:
                context.Response.StatusCode = validationException.StatusCode;
                break;

            case ApplicationException appException:
                context.Response.StatusCode = appException.StatusCode;
                break;

            case FluentValidation.ValidationException fluentException:
                context.Response.StatusCode = (int)HttpStatusCode.UnprocessableEntity;
                response.Message = "Erro de validação";
                response.Errors = fluentException.Errors
                    .GroupBy(x => x.PropertyName)
                    .ToDictionary(
                        k => k.Key,
                        v => v.Select(x => x.ErrorMessage).ToArray()
                    );
                break;

            default:
                context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;
                response.Message = "Erro interno do servidor";
                break;
        }

        return context.Response.WriteAsJsonAsync(response);
    }
}

public class ErrorResponse
{
    public string Message { get; set; } = string.Empty;

    public DateTime Timestamp { get; set; }

    public Dictionary<string, string[]>? Errors { get; set; }
}