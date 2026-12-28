# CI pipeline setup

## GitHub Actions (current execution platform)

GitHub Actions is the recommended way to run this project without an Azure DevOps account or Azure subscription.

1. Open the repository's [Actions tab](https://github.com/amitkrjha1996/azure-devops-cicd-platform/actions).
2. Select the **CI** workflow.
3. Open the run triggered by the commit to `main`.
4. Review the application test and container security jobs.

The workflow runs automatically for pushes to `main` and pull requests targeting `main`. It restores and tests the .NET 10 solution, tests and builds the Node.js 22 application, builds both Docker images, and scans them with Trivy.

### Optional GHCR publishing

1. Open **Actions > CI > Run workflow**.
2. Select the `main` branch.
3. Enable `publish_images`.
4. Run the workflow.

The workflow uses the built-in `GITHUB_TOKEN` with package write permission scoped to the container job. It publishes the same local images that passed Trivy scanning, tagged with the commit SHA. No personal access token or Azure subscription is needed.

## Azure DevOps (future migration/reference)

The root `azure-pipelines.yml` file is retained as an Azure DevOps implementation reference. If you later use Azure DevOps:

1. Create an Azure DevOps organization and project.
2. Connect this GitHub repository.
3. Create a pipeline using the existing `azure-pipelines.yml`.
4. Run the default pipeline. Publishing and deployment are disabled by default.
5. For GHCR publishing, configure a Docker Registry service connection named `ghcr-registry` and set `publishImages=true`.
6. For Azure deployment, configure an Azure Resource Manager service connection and an existing Container App, then follow [deployment guidance](DEPLOYMENT.md).

## Security guidance

- Do not store tokens in YAML, repository files or plain-text pipeline variables.
- Keep publishing disabled unless the image scan has passed.
- Protect `main` with pull-request review and required checks.
- Use immutable commit-SHA image tags for deployments.
- Configure protected environments and approvals before production use.
