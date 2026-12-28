# .NET sample API

A minimal .NET 10 API used by the Azure DevOps pipeline.

## Endpoints

- `GET /` returns service metadata.
- `GET /healthz` returns a health status.

## Local validation

```bash
dotnet restore DotnetApi.sln
dotnet test DotnetApi.sln --configuration Release
dotnet run --project src/DotnetApi/DotnetApi.csproj
```
