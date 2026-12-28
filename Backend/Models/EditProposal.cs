namespace Backend.Models;

public sealed record EditProposal(
    int Id,
    int ArticleId,
    string ContributorName,
    string? ContributorEmail,
    string Summary,
    string ProposedContent,
    string SourceUrl,
    string Status,
    string? ReviewNote,
    string? ReviewerName,
    DateTimeOffset? ReviewedAt,
    DateTimeOffset CreatedAt);

public sealed record CreateProposalRequest(
    int ArticleId,
    string ContributorName,
    string? ContributorEmail,
    string Summary,
    string ProposedContent,
    string SourceUrl);

public sealed record ReviewProposalRequest(string Status, string ReviewNote, string ReviewerName);
