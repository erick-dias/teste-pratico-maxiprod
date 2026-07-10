namespace GastosResidenciais.Api.Dtos;

/// <summary>Totais de receitas, despesas e saldo de uma pessoa.</summary>
public class PessoaTotalDto
{
    public int PessoaId { get; set; }

    public string Nome { get; set; } = string.Empty;

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    /// <summary>Saldo = TotalReceitas - TotalDespesas.</summary>
    public decimal Saldo { get; set; }
}
