# Platform architecture

## Delivery path

1. A pull request or push to `main` triggers Azure Pipelines.
2. The validation stage restores and tests the .NET 10 solution and runs Node.js 22 tests and syntax validation.
3. The container stage builds both images from the repository root.
4. Trivy scans the locally built images and blocks the job on HIGH or CRITICAL findings.
5. If `publishImages=true`, the pipeline authenticates to GHCR and publishes the exact image artifacts that passed scanning.
6. If both `publishImages=true` and `deployToAzure=true`, the optional deployment stage updates an existing non-production Azure Container App.

## Design decisions

- The pipeline is YAML-first and keeps application build steps in reusable templates.
- Application tests run before container creation to provide faster feedback.
- Images are scanned before registry publishing.
- Build IDs provide immutable release tags; `latest` is convenience-only.
- Publishing and deployment are disabled by default to avoid accidental external changes.
- Azure deployment updates an existing resource and does not provision infrastructure.

## Trust boundaries

- GitHub stores source code and reviewed pipeline definitions.
- Azure DevOps executes pipeline jobs and stores service connection references.
- GHCR stores container images.
- Azure Resource Manager service connection authorizes deployment only when the optional stage is enabled.
- Azure DevOps Environments provide deployment history and approval/check controls.
