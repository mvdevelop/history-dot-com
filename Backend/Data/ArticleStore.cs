using System.Text.Json;
using Backend.Models;

namespace Backend.Data;

public sealed class ArticleStore
{
    private readonly string _filePath;
    private readonly object _sync = new();
    private readonly JsonSerializerOptions _jsonOptions = new(JsonSerializerDefaults.Web) { WriteIndented = true };

    public ArticleStore(IWebHostEnvironment environment)
    {
        _filePath = Path.Combine(environment.ContentRootPath, "Data", "articles.json");
    }

    public IReadOnlyCollection<Article> GetAll()
    {
        lock (_sync) return Read().AsReadOnly();
    }

    public Article? GetBySlug(string slug)
    {
        lock (_sync) return Read().FirstOrDefault(item => item.Slug.Equals(slug, StringComparison.OrdinalIgnoreCase));
    }

    public Article? GetById(int id)
    {
        lock (_sync) return Read().FirstOrDefault(item => item.Id == id);
    }

    public Article? UpdateBody(int id, string body)
    {
        lock (_sync)
        {
            var items = Read();
            var index = items.FindIndex(item => item.Id == id);
            if (index < 0) return null;
            var updated = items[index] with { Body = body, UpdatedAt = DateTimeOffset.UtcNow };
            items[index] = updated;
            File.WriteAllText(_filePath, JsonSerializer.Serialize(items, _jsonOptions));
            return updated;
        }
    }

    private List<Article> Read()
    {
        if (!File.Exists(_filePath)) return [];
        var json = File.ReadAllText(_filePath);
        return JsonSerializer.Deserialize<List<Article>>(json, _jsonOptions) ?? [];
    }
}
