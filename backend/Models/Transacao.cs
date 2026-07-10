namespace GastosResidenciais.Api.Models;

/// <summary>
/// Uma transação (receita ou despesa) associada a uma Pessoa.
/// </summary>
/// <remarks>
/// Regra de negócio: se a Pessoa dona da transação for menor de 18 anos,
/// o Tipo só pode ser Despesa. Essa regra depende de outra entidade
/// (Pessoa.Idade), por isso é validada no TransacaoService, e não aqui.
/// </remarks>
public class Transacao
{
    public int Id { get; set; }

    public string Descricao { get; set; } = string.Empty;

    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    /// <summary>Chave estrangeira para a Pessoa dona da transação.</summary>
    public int PessoaId { get; set; }

    public Pessoa? Pessoa { get; set; }
}
