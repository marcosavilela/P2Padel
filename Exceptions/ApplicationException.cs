namespace P2Padel.Api.Exceptions;

public abstract class ApplicationException : Exception
{
    public int StatusCode { get; protected set; }

    protected ApplicationException(string message, int statusCode = 400) : base(message)
    {
        StatusCode = statusCode;
    }
}

public class DuplicateEmailException : ApplicationException
{
    public DuplicateEmailException(string message) : base(message, 409) { }
}

public class InvalidCredentialsException : ApplicationException
{
    public InvalidCredentialsException(string message) : base(message, 401) { }
}

public class NotFoundException : ApplicationException
{
    public NotFoundException(string message) : base(message, 404) { }
}

public class ValidationException : ApplicationException
{
    public ValidationException(string message) : base(message, 422) { }
}