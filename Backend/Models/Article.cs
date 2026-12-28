namespace Backend.Models;

public sealed record Article(
    int Id,
    string Slug,
    string Title,
    string Summary,
    string Body,
    string Status,
    string Quality,
    DateTimeOffset UpdatedAt);
