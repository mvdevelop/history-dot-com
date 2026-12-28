using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/reports")]
public sealed class ReportsController(ReportStore store) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyCollection<ContentReport>> GetAll() => Ok(store.GetAll());

    [HttpPost]
    public ActionResult<ContentReport> Create(CreateReportRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Description) || string.IsNullOrWhiteSpace(request.Category)) return BadRequest(new { error = "Categoria e descrição são obrigatórias." });
        return Created("/api/reports", store.Add(request));
    }

    [HttpPatch("{id:int}")]
    public ActionResult<ContentReport> Resolve(int id, ResolveReportRequest request)
    {
        if (request.Status is not ("resolved" or "dismissed")) return BadRequest(new { error = "Status inválido." });
        var report = store.Resolve(id, request);
        return report is null ? Conflict(new { error = "Denúncia inexistente ou já encerrada." }) : Ok(report);
    }
}
