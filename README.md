# Azure DevOps CI/CD Platform

A portfolio-grade, reusable CI/CD reference platform built with Azure DevOps YAML Pipelines, GitHub source control, .NET 10, Node.js 22, Docker, Trivy, and GitHub Container Registry (GHCR).

The repository demonstrates application validation, automated tests, container builds, vulnerability scanning, image publishing, and gated deployment patterns. The default pipeline is designed to run without an Azure subscription. Azure-hosted deployment is documented as an optional extension.

## Platform flow

```text
GitHub
  |
  v
Azure DevOps Pipeline
  |-- Validate repository and pipeline inputs
  |-- Build and test .NET 10 application
  |-- Install, test and build Node.js 22 application
  |-- Build Docker images
  |-- Scan images with Trivy
  |-- Publish images to GHCR (opt-in)
  |
  v
Optional deployment stage
  |-- Environment approvals
  |-- Azure service connection
  |-- Azure Container Apps deployment (opt-in)
  |
  v
Deployment verification and rollback guidance
```

## Repository layout

| Path | Purpose |
|---|---|
| `azure-pipelines.yml` | Main multi-stage pipeline |
| `pipelines/templates/` | Reusable build, test, container and deployment templates |
| `apps/dotnet-api/` | .NET 10 minimal API and unit tests |
| `apps/node-api/` | Node.js 22 API and tests |
| `docker/` | Application Dockerfiles |
| `scripts/` | Local validation and helper scripts |
| `docs/` | Setup, security, release and operations guides |

## Quick start

### Run the sample applications locally

.NET 10:

```bash
cd apps/dotnet-api
dotnet restore
dotnet test
dotnet run
```

Node.js 22:

```bash
cd apps/node-api
npm ci
npm test
npm start
```

### Run the container builds

From the repository root:

```bash
docker build -f docker/dotnet.Dockerfile -t cicd-dotnet:local .
docker build -f docker/node.Dockerfile -t cicd-node:local .
```

### Run image security scans

Install Trivy, then:

```bash
trivy image --severity HIGH,CRITICAL --exit-code 1 cicd-dotnet:local
trivy image --severity HIGH,CRITICAL --exit-code 1 cicd-node:local
```

## Azure DevOps setup

1. Create an Azure DevOps project and add this GitHub repository as a repository resource.
2. Create a pipeline from the existing `azure-pipelines.yml`.
3. Run the default pipeline. It builds, tests, builds container images and scans them. It does not publish images or deploy by default.
4. To publish images, create a Docker Registry service connection for GHCR and configure the pipeline variables documented in [pipeline setup](docs/PIPELINE-SETUP.md).
5. For Azure deployment, configure an Azure Resource Manager service connection, provision an Azure Container Apps environment, and follow [deployment guidance](docs/DEPLOYMENT.md).

Protect production with Azure DevOps Environment approvals and checks. Do not store credentials in YAML or commit secrets.

## Pipeline behavior and safe defaults

- Pull requests and pushes to `main` run validation, tests, Docker builds and Trivy scans.
- GHCR publishing is opt-in and requires a configured Docker Registry service connection.
- Azure deployment is a separate, opt-in stage and requires an Azure subscription, provisioned target resources and an Azure service connection.
- The pipeline does not create cloud infrastructure or silently deploy to production.
- Pin production tool and task versions, review scan findings, and use protected environments before adopting this reference in a real service.

## Quality and security

- Non-root container users where supported.
- Multi-stage Docker builds to keep runtime images smaller.
- Unit tests for both sample applications.
- Trivy scans with HIGH and CRITICAL severity thresholds.
- No credentials, tokens or production endpoints in source control.
- Optional publishing and deployment are disabled by default.

## Demonstration checklist

- [ ] Connect the repository to Azure DevOps.
- [ ] Run the default CI pipeline successfully.
- [ ] Review test results and Trivy scan output.
- [ ] Configure GHCR service connection and enable image publishing.
- [ ] Configure a non-production deployment environment.
- [ ] Add production approval checks and validate rollback procedures.

## Limitations

This is a reference implementation, not a claim of a live production deployment. GHCR publishing and Azure deployment require external credentials and infrastructure. The core build and test pipeline can be exercised without an Azure subscription.

## License

MIT. See [LICENSE](LICENSE).
