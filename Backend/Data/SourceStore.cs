using System.Text.Json;
using Backend.Models;

namespace Backend.Data;

public sealed class SourceStore(IWebHostEnvironment environment)
{
    private readonly string _filePath = Path.Combine(environment.ContentRootPath, "Data", "sources.json");
    private readonly object _sync = new();
    private readonly JsonSerializerOptions _options = new(JsonSerializerDefaults.Web) { WriteIndented = true };
    public IReadOnlyCollection<Source> GetByArticle(int articleId) { lock (_sync) return Read().Where(item => item.ArticleId == articleId).ToArray(); }
    public Source Add(CreateSourceRequest request) { lock (_sync) { var items = Read(); var source = new Source(items.Count == 0 ? 1 : items.Max(item => item.Id) + 1, request.ArticleId, request.Title.Trim(), request.Author.Trim(), request.Publisher.Trim(), request.Year, request.Url.Trim(), request.Type.Trim(), DateTimeOffset.UtcNow); items.Add(source); Write(items); return source; } }
    private List<Source> Read() => !File.Exists(_filePath) ? [] : JsonSerializer.Deserialize<List<Source>>(File.ReadAllText(_filePath), _options) ?? [];
    private void Write(List<Source> items) => File.WriteAllText(_filePath, JsonSerializer.Serialize(items, _options));
}
