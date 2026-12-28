function createResponse(pathname) {
  if (pathname === "/healthz") {
    return { statusCode: 200, body: { status: "healthy" } };
  }

  if (pathname === "/") {
    return {
      statusCode: 200,
      body: {
        name: "Azure DevOps CI/CD Platform",
        service: "node-api",
        version: process.env.APP_VERSION || "local"
      }
    };
  }

  return { statusCode: 404, body: { error: "Not found" } };
}

module.exports = { createResponse };
