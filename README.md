# Azure DevOps CI/CD Platform

[![CI](https://github.com/amitkrjha1996/azure-devops-cicd-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/amitkrjha1996/azure-devops-cicd-platform/actions/workflows/ci.yml)

A portfolio-grade, reusable CI/CD reference platform built with Azure DevOps YAML Pipelines, GitHub source control, .NET 10, Node.js 22, Docker, Trivy, and GitHub Container Registry (GHCR).

The repository demonstrates application validation, automated tests, container builds, vulnerability scanning and optional image publishing. **GitHub Actions is the runnable CI platform**, so you can execute the project without an Azure DevOps account or Azure subscription. The Azure DevOps YAML pipeline is retained as a migration/reference implementation. Azure-hosted deployment is documented as an optional extension.

## Platform flow

```text
GitHub
  |
  v
Azure DevOps Pipeline
  |-- Validate and test .NET 10 and Node.js 22 applications
  |-- Build Docker images
  |-- Scan the exact built images with Trivy
  |-- Publish scanned images to GHCR (opt-in)
  |
  v
Optional Azure Container Apps deployment
  |-- Environment approvals
  |-- Azure service connection
  |-- Deploy build-specific image tag
  |
  v
Health verification and rollback guidance
```

## Repository layout

| Path | Purpose |
|---|---|
| `.github/workflows/ci.yml` | Runnable GitHub Actions CI workflow |
| `azure-pipelines.yml` | Azure DevOps migration/reference pipeline |
| `pipelines/templates/` | Reusable .NET and Node.js test steps |
| `apps/dotnet-api/` | .NET 10 minimal API and xUnit tests |
| `apps/node-api/` | Node.js 22 API and Node test runner tests |
| `docker/` | Multi-stage application Dockerfiles |
| `scripts/` | Local validation helpers |
| `docs/` | Pipeline setup, deployment, security and operations guides |

## Quick start

.NET 10:

```bash
cd apps/dotnet-api
dotnet restore DotnetApi.sln
dotnet test DotnetApi.sln
dotnet run --project src/DotnetApi/DotnetApi.csproj
```

Node.js 22:

```bash
cd apps/node-api
npm ci
npm test
npm run build
npm start
```

Build containers from the repository root:

```bash
docker build -f docker/dotnet.Dockerfile -t cicd-dotnet:local .
docker build -f docker/node.Dockerfile -t cicd-node:local .
```

## Azure DevOps setup

1. Create an Azure DevOps project and connect this GitHub repository.
2. Create a pipeline using the existing `azure-pipelines.yml`.
3. Run the default pipeline. It validates and tests both applications, builds both images and scans them. It does not require an Azure subscription, registry credentials or cloud deployment.
4. To publish images, configure the GHCR Docker Registry service connection and set `publishImages=true`. See [pipeline setup](docs/PIPELINE-SETUP.md).
5. To deploy, configure an existing Azure Container App, an Azure Resource Manager service connection and an Azure DevOps Environment. Set both `publishImages=true` and `deployToAzure=true`. See [deployment guidance](docs/DEPLOYMENT.md).

## Safe defaults

- Pull requests and pushes to `main` run validation, tests, container builds and Trivy scans.
- The exact images that pass the scan are the images pushed to GHCR.
- Publishing and Azure deployment are disabled by default.
- Deployment updates an existing Container App. It does not provision infrastructure.
- Credentials are provided through service connections, never committed to source control.

## Security and operations

- Non-root container users.
- Multi-stage .NET container build.
- Automated tests for both sample applications.
- Trivy HIGH and CRITICAL vulnerability gate.
- Environment approvals and rollback guidance for deployments.
- See [security model](docs/SECURITY.md) and [operations runbook](docs/OPERATIONS.md).

## Verified CI run

The first complete GitHub Actions run passed application tests, both Docker builds, and Trivy scans for both images: [view successful run](https://github.com/amitkrjha1996/azure-devops-cicd-platform/actions/runs/52252888342).

## Demonstration checklist

- [x] Run the GitHub Actions CI workflow successfully.
- [x] Review application test results and Trivy scan output.
- [x] Review test results and Trivy findings.
- [ ] Configure GHCR service connection and enable publishing.
- [ ] Configure a non-production deployment environment.
- [ ] Add production approval checks and validate rollback procedures.

## Limitations

This is a reference implementation, not a claim of a live production deployment. GHCR publishing and Azure deployment require external credentials and infrastructure. The core CI pipeline can run without an Azure subscription.

## License

MIT. See [LICENSE](LICENSE).


## Free live demo deployment

A Render Blueprint is included at `render.yaml` for deploying the Node.js API as a free Docker web service in Singapore. The service is deployed and Render's deployment logs report it as live.\n\n- **Live API:** https://amit-cicd-platform-api.onrender.com\n- **Health endpoint:** https://amit-cicd-platform-api.onrender.com/healthz\n\nIt waits for GitHub checks to pass before automatic deployments. Follow [the Render deployment guide](docs/RENDER-DEPLOYMENT.md) to connect the repository and manage the service.

The free service sleeps after 15 minutes without traffic and can take about a minute to wake. It is suitable for a portfolio demo, not production. The .NET API remains covered by CI and is not deployed in the free Blueprint.

## Live API monitoring

The [Live API Health Monitor](.github/workflows/monitor-api.yml) workflow checks the Render /healthz endpoint every five minutes and can also be started manually. It validates HTTP 200 and the JSON health status, retries transient failures, and records check time and response time in the run summary. Optional Microsoft Teams status cards can be enabled by adding the TEAMS_WEBHOOK_URL repository secret. See the [monitoring and Teams setup guide](docs/MONITORING.md).

## Live API monitoring

The [`Live API Health Monitor`](.github/workflows/monitor-api.yml) workflow checks the Render `/healthz` endpoint every 5 minutes and can also be started manually from the GitHub Actions tab. It verifies the HTTP 200 response and the JSON body (`status: healthy`), retries transient request failures, and records the check time and response time in the workflow summary. A failed check fails the workflow run. GitHub Actions failure notifications depend on your GitHub notification settings.
