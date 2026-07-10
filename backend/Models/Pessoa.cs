namespace GastosResidenciais.Api.Models;

// cada pessoa pode ter varias transacoes
public class Pessoa
{
    public int Id { get; set; }

    public string Nome { get; set; } = string.Empty;

    public int Idade { get; set; }

    //lista de transações dessa pessoa
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
