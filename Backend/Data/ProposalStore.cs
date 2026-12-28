using System.Text.Json;
using Backend.Models;

namespace Backend.Data;

public sealed class ProposalStore(IWebHostEnvironment environment)
{
    private readonly string _filePath = Path.Combine(environment.ContentRootPath, "Data", "proposals.json");
    private readonly object _sync = new();
    private readonly JsonSerializerOptions _options = new(JsonSerializerDefaults.Web) { WriteIndented = true };

    public IReadOnlyCollection<EditProposal> GetAll()
    {
        lock (_sync) return Read().OrderByDescending(item => item.CreatedAt).ToArray();
    }

    public EditProposal Add(CreateProposalRequest request)
    {
        lock (_sync)
        {
            var items = Read();
            var proposal = new EditProposal(items.Count == 0 ? 1 : items.Max(item => item.Id) + 1, request.ArticleId, request.ContributorName.Trim(), request.ContributorEmail?.Trim(), request.Summary.Trim(), request.ProposedContent.Trim(), request.SourceUrl.Trim(), "pending_review", null, null, null, DateTimeOffset.UtcNow);
            items.Add(proposal);
            Write(items);
            return proposal;
        }
    }

    public EditProposal? Review(int id, ReviewProposalRequest request)
    {
        lock (_sync)
        {
            var items = Read();
            var index = items.FindIndex(item => item.Id == id);
            if (index < 0 || items[index].Status != "pending_review") return null;
            var current = items[index];
            var updated = current with { Status = request.Status, ReviewNote = request.ReviewNote.Trim(), ReviewerName = request.ReviewerName.Trim(), ReviewedAt = DateTimeOffset.UtcNow };
            items[index] = updated;
            Write(items);
            return updated;
        }
    }

    private List<EditProposal> Read()
    {
        if (!File.Exists(_filePath)) return [];
        return JsonSerializer.Deserialize<List<EditProposal>>(File.ReadAllText(_filePath), _options) ?? [];
    }

    private void Write(List<EditProposal> items) => File.WriteAllText(_filePath, JsonSerializer.Serialize(items, _options));
}
