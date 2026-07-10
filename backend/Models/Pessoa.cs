namespace GastosResidenciais.Api.Models;

/// <summary>
/// Uma pessoa do domicílio que pode ter transações associadas.
/// </summary>
public class Pessoa
{
    public int Id { get; set; }

    public string Nome { get; set; } = string.Empty;

    public int Idade { get; set; }

    /// <summary>
    /// Transações da pessoa. Configurada no AppDbContext para exclusão em
    /// cascata: apagar a Pessoa apaga automaticamente todas as Transacoes dela.
    /// </summary>
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
