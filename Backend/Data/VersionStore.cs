using System.Text.Json;
using Backend.Models;

namespace Backend.Data;

public sealed class VersionStore(IWebHostEnvironment environment)
{
    private readonly string _filePath = Path.Combine(environment.ContentRootPath, "Data", "versions.json");
    private readonly object _sync = new();
    private readonly JsonSerializerOptions _options = new(JsonSerializerDefaults.Web) { WriteIndented = true };

    public IReadOnlyCollection<ArticleVersion> GetByArticle(int articleId)
    {
        lock (_sync) return Read().Where(item => item.ArticleId == articleId).OrderByDescending(item => item.VersionNumber).ToArray();
    }

    public ArticleVersion Add(int articleId, string body, string summary, string authorName)
    {
        lock (_sync)
        {
            var items = Read();
            var next = items.Where(item => item.ArticleId == articleId).Select(item => item.VersionNumber).DefaultIfEmpty(0).Max() + 1;
            var version = new ArticleVersion(items.Count == 0 ? 1 : items.Max(item => item.Id) + 1, articleId, next, body, summary, authorName, DateTimeOffset.UtcNow, "published");
            items.Add(version);
            File.WriteAllText(_filePath, JsonSerializer.Serialize(items, _options));
            return version;
        }
    }

    private List<ArticleVersion> Read() => !File.Exists(_filePath) ? [] : JsonSerializer.Deserialize<List<ArticleVersion>>(File.ReadAllText(_filePath), _options) ?? [];
}
