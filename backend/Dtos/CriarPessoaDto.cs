using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Dtos;

/// <summary>Dados recebidos para cadastrar uma nova Pessoa.</summary>
public class CriarPessoaDto
{
    [Required(ErrorMessage = "Nome é obrigatório.")]
    [StringLength(120, ErrorMessage = "Nome deve ter no máximo 120 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 130, ErrorMessage = "Idade deve estar entre 0 e 130.")]
    public int Idade { get; set; }
}
