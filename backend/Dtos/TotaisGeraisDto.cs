namespace GastosResidenciais.Api.Dtos;

/// <summary>Totais por pessoa mais a soma geral de todas elas.</summary>
public class TotaisGeraisDto
{
    public List<PessoaTotalDto> Pessoas { get; set; } = new();

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    public decimal TotalSaldo { get; set; }
}
