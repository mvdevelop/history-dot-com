namespace Backend.Models;

public sealed record Source(int Id, int ArticleId, string Title, string Author, string Publisher, int? Year, string Url, string Type, DateTimeOffset CreatedAt);
public sealed record CreateSourceRequest(int ArticleId, string Title, string Author, string Publisher, int? Year, string Url, string Type);
