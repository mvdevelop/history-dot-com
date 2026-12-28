using System.Text.Json;
using Backend.Models;

namespace Backend.Data;

public sealed class ReportStore(IWebHostEnvironment environment)
{
    private readonly string _filePath = Path.Combine(environment.ContentRootPath, "Data", "reports.json");
    private readonly object _sync = new();
    private readonly JsonSerializerOptions _options = new(JsonSerializerDefaults.Web) { WriteIndented = true };
    public IReadOnlyCollection<ContentReport> GetAll() { lock (_sync) return Read().OrderByDescending(item => item.CreatedAt).ToArray(); }
    public ContentReport Add(CreateReportRequest request) { lock (_sync) { var items = Read(); var report = new ContentReport(items.Count == 0 ? 1 : items.Max(item => item.Id) + 1, request.ArticleId, request.ReporterName.Trim(), request.Category.Trim(), request.Description.Trim(), "open", null, DateTimeOffset.UtcNow, null); items.Add(report); Write(items); return report; } }
    public ContentReport? Resolve(int id, ResolveReportRequest request) { lock (_sync) { var items = Read(); var index = items.FindIndex(item => item.Id == id); if (index < 0 || items[index].Status != "open") return null; var updated = items[index] with { Status = request.Status, ModeratorNote = request.ModeratorNote.Trim(), ResolvedAt = DateTimeOffset.UtcNow }; items[index] = updated; Write(items); return updated; } }
    private List<ContentReport> Read() => !File.Exists(_filePath) ? [] : JsonSerializer.Deserialize<List<ContentReport>>(File.ReadAllText(_filePath), _options) ?? [];
    private void Write(List<ContentReport> items) => File.WriteAllText(_filePath, JsonSerializer.Serialize(items, _options));
}
