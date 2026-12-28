using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api")]
public sealed class SourcesController(SourceStore store) : ControllerBase
{
    [HttpGet("articles/{articleId:int}/sources")]
    public ActionResult<IReadOnlyCollection<Source>> Get(int articleId) => Ok(store.GetByArticle(articleId));

    [HttpPost("sources")]
    public ActionResult<Source> Create(CreateSourceRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Url)) return BadRequest(new { error = "Título e URL são obrigatórios." });
        return Created("/api/sources", store.Add(request));
    }
}
