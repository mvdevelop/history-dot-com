using Backend.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<ArticleStore>();
builder.Services.AddSingleton<ProposalStore>();
builder.Services.AddSingleton<VersionStore>();
builder.Services.AddSingleton<SourceStore>();
builder.Services.AddSingleton<ReportStore>();
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddCors(options => options.AddPolicy("Frontend", policy =>
    policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

app.UseCors("Frontend");
app.UseAuthorization();

app.MapControllers();

app.Run();
