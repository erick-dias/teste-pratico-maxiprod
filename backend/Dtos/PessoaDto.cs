namespace GastosResidenciais.Api.Dtos;

/// <summary>Formato de Pessoa devolvido pela API (não expõe a entidade do EF diretamente).</summary>
public class PessoaDto
{
    public int Id { get; set; }

    public string Nome { get; set; } = string.Empty;

    public int Idade { get; set; }
}
