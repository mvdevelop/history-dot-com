using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/proposals")]
public sealed class ProposalsController(ProposalStore store, ArticleStore articleStore, VersionStore versionStore) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyCollection<EditProposal>> GetAll() => Ok(store.GetAll());

    [HttpPost]
    public ActionResult<EditProposal> Create(CreateProposalRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.ContributorName) || string.IsNullOrWhiteSpace(request.Summary) || string.IsNullOrWhiteSpace(request.ProposedContent) || string.IsNullOrWhiteSpace(request.SourceUrl))
            return BadRequest(new { error = "Nome, resumo, conteúdo e fonte são obrigatórios." });
        return Created("/api/proposals", store.Add(request));
    }

    [HttpPatch("{id:int}/review")]
    public ActionResult<EditProposal> Review(int id, ReviewProposalRequest request)
    {
        if (request.Status is not ("approved" or "rejected" or "needs_revision")) return BadRequest(new { error = "Status de revisão inválido." });
        var original = store.GetAll().FirstOrDefault(item => item.Id == id);
        if (original is null) return NotFound(new { error = "Proposta não encontrada." });
        if (original.Status != "pending_review") return Conflict(new { error = "Proposta já processada." });
        if (request.Status == "approved")
        {
            if (articleStore.GetById(original.ArticleId) is null) return NotFound(new { error = "Artigo relacionado não encontrado." });
            versionStore.Add(original.ArticleId, original.ProposedContent, original.Summary, original.ContributorName);
            articleStore.UpdateBody(original.ArticleId, original.ProposedContent);
        }
        var proposal = store.Review(id, request);
        return proposal is null ? Conflict(new { error = "Proposta já processada." }) : Ok(proposal);
    }
}
