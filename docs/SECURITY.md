# Security model

## Current controls

- Container images use multi-stage builds where appropriate.
- The Node.js container runs as the unprivileged `node` user.
- The Node.js runtime image removes npm and Corepack after dependency installation because the sample has no runtime package-manager requirement.
- The Node.js Alpine image upgrades BusyBox packages during the build to pick up available security fixes.
- The .NET runtime image uses the non-root `APP_UID` supplied by the official .NET image.
- Trivy scans local images and fails on HIGH or CRITICAL findings.
- Registry publishing and Azure deployment are opt-in.
- Credentials are supplied through service connections, not committed to source control.

## Production hardening checklist

- Pin base images by digest and update them through a reviewed dependency process.
- Generate and retain SBOMs for release images.
- Sign images and verify signatures before deployment.
- Publish immutable tags and deploy by digest.
- Add dependency, secret and infrastructure-as-code scanning.
- Use workload identity federation for Azure service connections where supported.
- Restrict service connection authorization to specific pipelines.
- Protect production environments with approvals and branch policies.
- Enable container registry retention and vulnerability assessment.
- Centralize application logs and configure alerts for failed deployments.
- Review Trivy findings; do not suppress vulnerabilities without documented risk acceptance.

This repository is a learning and portfolio reference. Its sample policies are not a substitute for an organization's security review.
