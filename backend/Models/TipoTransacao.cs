namespace GastosResidenciais.Api.Models;

/// <summary>
/// Tipo de uma transação financeira.
/// Guardado no banco como inteiro (0 = Despesa, 1 = Receita).
/// </summary>
public enum TipoTransacao
{
    Despesa = 0,
    Receita = 1
}
