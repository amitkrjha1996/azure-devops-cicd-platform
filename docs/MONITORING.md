# Live API Monitoring and Teams Notifications

The GitHub Actions workflow at .github/workflows/monitor-api.yml checks the public Render health endpoint every five minutes and supports manual runs.

## What the workflow checks

- Sends an HTTP request to the Render /healthz endpoint.
- Retries transient request failures twice.
- Requires HTTP 200 and a JSON response containing status: healthy.
- Writes the check time, HTTP status, and response time to the GitHub Actions run summary.
- Fails the workflow run when the endpoint is unavailable or returns an unexpected response.

GitHub-hosted scheduled workflows can start later than the exact cron minute. This is an availability check, not a strict five-minute SLA.

## Configure Microsoft Teams notifications

Teams notifications are optional. The workflow sends a status card after each monitoring run only when the repository secret is configured.

1. In Microsoft Teams, create or select a channel for the alerts.
2. Add a Teams Workflow using the trigger **When a Teams webhook request is received**. Choose the authentication option permitted by your organization.
3. Copy the generated webhook URL. Treat it as a credential.
4. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
5. Create the secret named **TEAMS_WEBHOOK_URL** and paste the webhook URL as its value.
6. Manually run **Live API Health Monitor** from the Actions tab and confirm the card arrives in Teams.

Do not put the webhook URL in the workflow file, README, source code, or screenshots. Do not share the URL in chat. If it is exposed, revoke or regenerate it in Teams Workflows.

## Notification behavior

The card reports whether the GitHub health-check job succeeded or failed and links to the corresponding GitHub Actions run. If the secret is not configured, the notification step is skipped and the health check still runs normally.

The notification confirms the result of the API health check. It does not independently prove that a Render deployment completed successfully.
