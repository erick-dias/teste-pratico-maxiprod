namespace GastosResidenciais.Api.Services;

/// <summary>
/// Lançada quando uma regra de negócio é violada (ex: pessoa menor de idade
/// tentando cadastrar uma receita). O controller captura essa exceção e
/// devolve 400 com a mensagem para o cliente.
/// </summary>
public class RegraDeNegocioException : Exception
{
    public RegraDeNegocioException(string message) : base(message)
    {
    }
}
