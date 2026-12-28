namespace Backend.Models;

public sealed record ContentReport(int Id, int ArticleId, string ReporterName, string Category, string Description, string Status, string? ModeratorNote, DateTimeOffset CreatedAt, DateTimeOffset? ResolvedAt);
public sealed record CreateReportRequest(int ArticleId, string ReporterName, string Category, string Description);
public sealed record ResolveReportRequest(string Status, string ModeratorNote);
