namespace Backend.Models;

public sealed record ArticleVersion(
    int Id,
    int ArticleId,
    int VersionNumber,
    string Body,
    string ChangeSummary,
    string AuthorName,
    DateTimeOffset CreatedAt,
    string Status);
