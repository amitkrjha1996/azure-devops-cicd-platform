# Node.js sample API

A dependency-light Node.js 22 HTTP API used by the Azure DevOps pipeline.

## Endpoints

- `GET /` returns service metadata.
- `GET /healthz` returns a health status.

## Local validation

```bash
npm ci
npm test
npm run build
npm start
```

The default port is 3000. Override it with the `PORT` environment variable.
