using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos;
using GastosResidenciais.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Concentra a regra de negócio de Transacao, separada do controller:
/// pessoa menor de 18 anos só pode cadastrar despesas, nunca receitas.
/// </summary>
public class TransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Transacao> CriarAsync(CriarTransacaoDto dto)
    {
        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa is null)
        {
            throw new RegraDeNegocioException($"Pessoa com Id {dto.PessoaId} não encontrada.");
        }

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

        // Recarrega com a Pessoa incluída para o controller montar o DTO de resposta.
        transacao.Pessoa = pessoa;
        return transacao;
    }
}
