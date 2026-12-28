using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/articles/{articleId:int}/versions")]
public sealed class VersionsController(VersionStore store) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyCollection<ArticleVersion>> Get(int articleId) => Ok(store.GetByArticle(articleId));
}
