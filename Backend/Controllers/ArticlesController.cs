using Backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/articles")]
public sealed class ArticlesController : ControllerBase
{
    private static readonly List<Article> Articles =
    [
        new Article(
            1,
            "revolucao-francesa",
            "Revolução Francesa",
            "Transformações políticas e sociais que alteraram profundamente a França entre 1789 e 1799.",
            "A Revolução Francesa foi um período de profundas transformações políticas e sociais na França. O movimento levou ao fim da monarquia absolutista e influenciou debates sobre cidadania, direitos e soberania popular.",
            "published",
            "reviewed",
            new DateTimeOffset(2025, 1, 10, 0, 0, 0, TimeSpan.Zero))
    ];

    [HttpGet]
    public ActionResult<IReadOnlyCollection<Article>> GetAll() => Ok(Articles);

    [HttpGet("{slug}")]
    public ActionResult<Article> GetBySlug(string slug)
    {
        var article = Articles.FirstOrDefault(item => item.Slug.Equals(slug, StringComparison.OrdinalIgnoreCase));
        return article is null ? NotFound() : Ok(article);
    }
}
