namespace GastosResidenciais.Api.Dtos;


public class PessoaTotalDto
{
    public int PessoaId { get; set; }

    public string Nome { get; set; } = string.Empty;

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    // Saldo = TotalReceitas - TotalDespesas.
    public decimal Saldo { get; set; }
}
