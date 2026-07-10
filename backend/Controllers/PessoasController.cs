using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos;
using GastosResidenciais.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers;

/// <summary>
/// CRUD de Pessoas. Não há regra de negócio complexa aqui (fica no
/// TransacaoService), então o controller conversa direto com o AppDbContext.
/// </summary>
[ApiController]
[Route("api/pessoas")]
public class PessoasController : ControllerBase
{
    private readonly AppDbContext _context;

    public PessoasController(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>Lista todas as pessoas cadastradas.</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PessoaDto>>> Listar()
    {
        var pessoas = await _context.Pessoas
            .Select(p => new PessoaDto { Id = p.Id, Nome = p.Nome, Idade = p.Idade })
            .ToListAsync();

        return Ok(pessoas);
    }

    /// <summary>
    /// Cadastra uma nova pessoa. A validação de Nome/Idade acontece
    /// automaticamente pelos atributos em CriarPessoaDto ([ApiController]
    /// retorna 400 sozinho quando o ModelState é inválido).
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<PessoaDto>> Criar(CriarPessoaDto dto)
    {
        var pessoa = new Pessoa { Nome = dto.Nome, Idade = dto.Idade };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        var resultado = new PessoaDto { Id = pessoa.Id, Nome = pessoa.Nome, Idade = pessoa.Idade };
        return StatusCode(StatusCodes.Status201Created, resultado);
    }

    /// <summary>
    /// Remove uma pessoa. As transações dela são apagadas junto em cascata
    /// (constraint ON DELETE CASCADE configurada no AppDbContext/migration).
    /// </summary>
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Deletar(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);
        if (pessoa is null)
        {
            return NotFound();
        }

        _context.Pessoas.Remove(pessoa);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    /// <summary>
    /// Totais de receitas, despesas e saldo de cada pessoa, mais a soma geral.
    /// Os somatórios (Sum) rodam no próprio banco, via subquery correlacionada
    /// por pessoa — não carregamos todas as transações em memória.
    /// </summary>
    [HttpGet("totais")]
    public async Task<ActionResult<TotaisGeraisDto>> Totais()
    {
        var pessoasTotais = await _context.Pessoas
            .Select(p => new PessoaTotalDto
            {
                PessoaId = p.Id,
                Nome = p.Nome,
                TotalReceitas = p.Transacoes
                    .Where(t => t.Tipo == TipoTransacao.Receita)
                    .Sum(t => (decimal?)t.Valor) ?? 0,
                TotalDespesas = p.Transacoes
                    .Where(t => t.Tipo == TipoTransacao.Despesa)
                    .Sum(t => (decimal?)t.Valor) ?? 0
            })
            .ToListAsync();

        foreach (var pessoaTotal in pessoasTotais)
        {
            pessoaTotal.Saldo = pessoaTotal.TotalReceitas - pessoaTotal.TotalDespesas;
        }

        var resultado = new TotaisGeraisDto
        {
            Pessoas = pessoasTotais,
            TotalReceitas = pessoasTotais.Sum(p => p.TotalReceitas),
            TotalDespesas = pessoasTotais.Sum(p => p.TotalDespesas),
            TotalSaldo = pessoasTotais.Sum(p => p.Saldo)
        };

        return Ok(resultado);
    }
}
