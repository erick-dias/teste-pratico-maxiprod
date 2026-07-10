using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Dtos;

// O que a API espera receber no POST /api/pessoas

public class CriarPessoaDto
{
    [Required(ErrorMessage = "Nome é obrigatório.")]
    [StringLength(120, ErrorMessage = "Nome deve ter no máximo 120 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 130, ErrorMessage = "Idade deve estar entre 0 e 130.")]
    public int Idade { get; set; }
}
