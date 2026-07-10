namespace GastosResidenciais.Api.Services;


public class RegraDeNegocioException : Exception
{
    public RegraDeNegocioException(string message) : base(message)
    {
    }
}
