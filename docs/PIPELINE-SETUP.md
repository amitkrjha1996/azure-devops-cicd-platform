# Azure DevOps pipeline setup

## 1. Connect GitHub

1. Create an Azure DevOps organization and project.
2. In Azure DevOps, open **Pipelines > New pipeline**.
3. Select **GitHub** and authorize access to this repository.
4. Select the repository and choose **Existing Azure Pipelines YAML file**.
5. Select `/azure-pipelines.yml` and save the pipeline.

The default run validates and tests both sample applications, builds both Docker images, and scans them with Trivy. No Azure subscription or registry credentials are needed for those stages.

## 2. Enable GHCR publishing

Publishing is deliberately disabled by default.

1. Create a GitHub Personal Access Token with the minimum package permissions needed to publish packages. Prefer a fine-grained token if it supports the required package access for your account.
2. In Azure DevOps, open **Project settings > Service connections > New service connection > Docker Registry**.
3. Choose **Others** as the registry type, set the Docker Registry URL to `https://ghcr.io`, and enter your GitHub username and token.
4. Name the service connection exactly `ghcr-registry`, or change the `ghcrServiceConnection` pipeline variable.
5. Restrict service connection use to this pipeline where possible.
6. Queue the pipeline and set `publishImages` to `true`.

The resulting image names are:

- `ghcr.io/amitkrjha1996/cicd-dotnet:<Build.BuildId>`
- `ghcr.io/amitkrjha1996/cicd-node:<Build.BuildId>`

The pipeline also publishes a `latest` tag. For production release processes, deploy immutable build tags or digests rather than relying on `latest`.

## 3. Configure pipeline permissions

- Grant pipeline access only to the required service connections.
- Do not put tokens in YAML, repository variables, source files, or command-line arguments.
- Use Azure DevOps secret variables or service connections for credentials.
- Require pull-request review for changes to pipeline definitions.
- Protect the `main` branch and use required build validation policies.

## 4. Run and review

Review the **Tests** and **ContainerBuildAndScan** stages. Trivy exits non-zero when HIGH or CRITICAL vulnerabilities are found. Review the vulnerability details and update the affected base image or package before approving a release.

## Hosted agent note

The sample uses `ubuntu-latest`. Pin a supported Microsoft-hosted image or a controlled self-hosted agent image when reproducibility requirements demand a fixed build environment.
