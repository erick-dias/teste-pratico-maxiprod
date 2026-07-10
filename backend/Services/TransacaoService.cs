using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos;
using GastosResidenciais.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Services;

// regras de negocio
public class TransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Transacao> CriarAsync(CriarTransacaoDto dto)
    {
        //confere se a pessoa existe antes de qualquer outra coisa
        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa is null)
        {
            throw new RegraDeNegocioException($"Pessoa com Id {dto.PessoaId} não encontrada.");
        }

        //menor de idade não pode ter receita
        if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
        {
            throw new RegraDeNegocioException(
                "Pessoas menores de 18 anos só podem cadastrar despesas, não receitas.");
        }

        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            PessoaId = dto.PessoaId
        };

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

      
        transacao.Pessoa = pessoa;
        return transacao;
    }
}
