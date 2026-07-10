using GastosResidenciais.Api.Models;

namespace GastosResidenciais.Api.Dtos;

// api devolve quando alguém pede uma Transacao
public class TransacaoDto
{
    public int Id { get; set; }

    public string Descricao { get; set; } = string.Empty;

    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    public int PessoaId { get; set; }

    // nome da pessoa ja passado para nao precisar buscar pelo front
    public string PessoaNome { get; set; } = string.Empty;
}
