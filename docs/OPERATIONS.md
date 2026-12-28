# Operations and release runbook

## Before a release

1. Confirm pull-request checks have passed.
2. Review test results and Trivy findings.
3. Confirm the target environment and approved image tag.
4. Confirm registry access and deployment service connection permissions.
5. Verify that the previous known-good image tag is recorded.

## During deployment

1. Use the Azure DevOps Environment deployment history.
2. Monitor the Container App revision and provisioning status.
3. Check application logs.
4. Call `/healthz` and verify the expected application response.
5. Stop promotion if health checks or smoke tests fail.

## Rollback

1. Identify the last known-good image tag.
2. Update the target Container App to that immutable tag.
3. Wait for the revision to become healthy.
4. Run the smoke test and inspect logs.
5. Record the incident, failed build and rollback image.

## Sample endpoints

- Node.js: `GET /` and `GET /healthz`, port 3000.
- .NET: `GET /` and `GET /healthz`, port 8080.
