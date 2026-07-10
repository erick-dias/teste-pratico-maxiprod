using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos;
using GastosResidenciais.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers;

// cadastro e listagem de Transacoes
[ApiController]
[Route("api/transacoes")]
public class TransacoesController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly TransacaoService _service;

    public TransacoesController(AppDbContext context, TransacaoService service)
    {
        _context = context;
        _service = service;
    }

    // GET /api/transacoes — lista tudo, já com o nome da pessoa dona.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TransacaoDto>>> Listar()
    {
        var transacoes = await _context.Transacoes
            .Include(t => t.Pessoa)
            .Select(t => new TransacaoDto
            {
                Id = t.Id,
                Descricao = t.Descricao,
                Valor = t.Valor,
                Tipo = t.Tipo,
                PessoaId = t.PessoaId,
                PessoaNome = t.Pessoa!.Nome
            })
            .ToListAsync();

        return Ok(transacoes);
    }

    // POST /api/transacoes — cadastra uma transação nova.
    // Quem valida de verdade é o TransacaoService; aqui eu só chamo ele e,
    // se der erro de regra de negócio, devolvo 400 com a mensagem.
    [HttpPost]
    public async Task<ActionResult<TransacaoDto>> Criar(CriarTransacaoDto dto)
    {
        try
        {
            var transacao = await _service.CriarAsync(dto);

            var resultado = new TransacaoDto
            {
                Id = transacao.Id,
                Descricao = transacao.Descricao,
                Valor = transacao.Valor,
                Tipo = transacao.Tipo,
                PessoaId = transacao.PessoaId,
                PessoaNome = transacao.Pessoa!.Nome
            };

            return StatusCode(StatusCodes.Status201Created, resultado);
        }
        catch (RegraDeNegocioException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }
}
