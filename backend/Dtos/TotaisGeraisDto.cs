namespace GastosResidenciais.Api.Dtos;


public class TotaisGeraisDto
{
    public List<PessoaTotalDto> Pessoas { get; set; } = new();

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    public decimal TotalSaldo { get; set; }
}
