var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => Results.Ok(new
{
    name = "Azure DevOps CI/CD Platform",
    service = "dotnet-api",
    version = Environment.GetEnvironmentVariable("APP_VERSION") ?? "local"
}));

app.MapGet("/healthz", () => Results.Ok(new { status = "healthy" }));

app.Run();

public partial class Program { }
