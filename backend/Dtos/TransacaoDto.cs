using GastosResidenciais.Api.Models;

namespace GastosResidenciais.Api.Dtos;

/// <summary>Formato de Transacao devolvido pela API.</summary>
public class TransacaoDto
{
    public int Id { get; set; }

    public string Descricao { get; set; } = string.Empty;

    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    public int PessoaId { get; set; }

    /// <summary>Nome da pessoa dona da transação, para facilitar a exibição no front-end.</summary>
    public string PessoaNome { get; set; } = string.Empty;
}
