# Optional Azure deployment

The deployment stage is disabled by default. It updates an **existing** Azure Container App and does not provision Azure resources.

## Prerequisites

- An Azure subscription and an existing Azure Container Apps environment.
- An existing Container App in the target resource group.
- An Azure Resource Manager service connection named `azure-cicd-nonprod` (or update the pipeline variable).
- A configured GHCR image pull credential on the Container App if the GHCR package is private.
- An Azure DevOps Environment named `cicd-platform-nonprod`.

## Enable the deployment stage

Set both pipeline variables:

- `publishImages = true`
- `deployToAzure = true`

Configure these variables to match the existing target:

- `azureServiceConnection`
- `azureEnvironment`
- `azureResourceGroup`
- `azureContainerApp`

The deployment job updates the sample Node.js image to the build-specific GHCR tag. The Container App must already exist and be configured to pull from GHCR. For a first-time deployment, configure ingress, target port 3000, and a health probe for `/healthz`.

## Approval gates

In Azure DevOps, open **Pipelines > Environments > cicd-platform-nonprod** and configure approvals/checks as appropriate. Use a separate protected production environment and require manual approval before production deployments.

## Rollback

The pipeline tags each image with the Azure DevOps build ID. To roll back, update the Container App to the previously verified image tag, then verify the health endpoint and application logs. Keep a record of the last known-good image tag for each environment.

## Important

No Azure deployment has been performed by this repository setup. Azure resources, permissions, registry access and environment approvals must be configured in the user's own subscription and Azure DevOps organization.
