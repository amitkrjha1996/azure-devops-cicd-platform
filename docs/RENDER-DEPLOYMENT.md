# Free demo deployment on Render

This repository includes a Render Blueprint at the repository root. It defines one public Node.js API web service built from the existing Dockerfile.

## What this deploys

- Service: `amit-cicd-platform-api`
- Runtime: Docker, using `docker/node.Dockerfile`
- Region: Singapore
- Plan: Free
- Health check: `/healthz`
- Auto-deploy: after the linked GitHub checks pass

The .NET API remains part of CI validation and container security scanning. It is not deployed by this free demo Blueprint so the project stays within the free instance-hour allowance.

## Deploy it

1. Create a free account at [Render](https://render.com/).
2. Open the [Render Blueprint dashboard](https://dashboard.render.com/blueprints).
3. Choose **New Blueprint Instance** and connect the public repository:
   `https://github.com/amitkrjha1996/azure-devops-cicd-platform`
4. Select branch `main` and Blueprint file `render.yaml`.
5. Review the planned service. Confirm that the service plan is **Free** and region is **Singapore**.
6. Click **Deploy Blueprint**.
7. Wait for the first deploy to finish. Render will show the public `onrender.com` URL in the service dashboard.

No Azure subscription, Azure DevOps account, GHCR credentials, or payment card is required for this deployment path.

## Verify the API

Open these endpoints using the URL shown by Render:

- `/` returns the service name, version and status metadata.
- `/healthz` returns `{"status":"healthy"}`.

You can also test from a terminal:

```bash
curl https://YOUR-SERVICE.onrender.com/
curl https://YOUR-SERVICE.onrender.com/healthz
```

## Free-tier limitations

Render's free web services spin down after 15 minutes without inbound traffic. The next request can take about a minute while the service starts. Free services have ephemeral filesystems and are intended for demos, testing and hobby projects, not production workloads. Do not store persistent user data in this sample API.

See [Render's current free-instance limits](https://render.com/docs/free) before deploying. Render's free allowance is shared across free services in the workspace.

## Deployment flow

A push to `main` triggers GitHub Actions. Render is configured with `autoDeployTrigger: checksPass`, so it waits for repository checks to pass before deploying the new commit.
