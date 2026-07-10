using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos;
using GastosResidenciais.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers;

// CRUD de Pessoas
[ApiController]
[Route("api/pessoas")]
public class PessoasController : ControllerBase
{
    private readonly AppDbContext _context;

    public PessoasController(AppDbContext context)
    {
        _context = context;
    }

    // GET /api/pessoas — lista todo mundo.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PessoaDto>>> Listar()
    {
        var pessoas = await _context.Pessoas
            .Select(p => new PessoaDto { Id = p.Id, Nome = p.Nome, Idade = p.Idade })
            .ToListAsync();

        return Ok(pessoas);
    }

    // POST /api/pessoas — cadastra uma pessoa nova.
    // Nome/Idade são validados sozinhos pelos atributos do CriarPessoaDto
    // (o [ApiController] já devolve 400 automático se algo estiver inválido).
    [HttpPost]
    public async Task<ActionResult<PessoaDto>> Criar(CriarPessoaDto dto)
    {
        var pessoa = new Pessoa { Nome = dto.Nome, Idade = dto.Idade };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        var resultado = new PessoaDto { Id = pessoa.Id, Nome = pessoa.Nome, Idade = pessoa.Idade };
        return StatusCode(StatusCodes.Status201Created, resultado);
    }

    // DELETE /api/pessoas/{id} — remove a pessoa.
    // As transações dela somem junto por causa do ON DELETE CASCADE que
    // configurei no AppDbContext (o banco cuida disso sozinho).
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

    // GET /api/pessoas/totais — receitas, despesas e saldo de cada pessoa,
    // mais o total geral. Os Sum() aqui viram SUM do SQL (o EF Core traduz
    // sozinho), então não fico carregando todas as transações pra memória
    // só pra somar.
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
