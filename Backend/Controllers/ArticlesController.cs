using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/articles")]
public sealed class ArticlesController(ArticleStore store) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyCollection<Article>> GetAll() => Ok(store.GetAll());

    [HttpGet("{slug}")]
    public ActionResult<Article> GetBySlug(string slug)
    {
        var article = store.GetBySlug(slug);
        return article is null ? NotFound() : Ok(article);
    }
}
