using System.ComponentModel.DataAnnotations;
using GastosResidenciais.Api.Models;

namespace GastosResidenciais.Api.Dtos;

/// <summary>Dados recebidos para cadastrar uma nova Transacao.</summary>
public class CriarTransacaoDto
{
    [Required(ErrorMessage = "Descrição é obrigatória.")]
    [StringLength(200, ErrorMessage = "Descrição deve ter no máximo 200 caracteres.")]
    public string Descricao { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue, ErrorMessage = "Valor deve ser maior que zero.")]
    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    /// <summary>
    /// Precisa apontar para uma Pessoa já cadastrada. Isso é conferido no
    /// TransacaoService (não dá pra validar "existe no banco" com um atributo).
    /// </summary>
    public int PessoaId { get; set; }
}
