const test = require("node:test");
const assert = require("node:assert/strict");
const { createResponse } = require("../src/app");

test("health endpoint returns healthy status", () => {
  const response = createResponse("/healthz");
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { status: "healthy" });
});

test("root endpoint identifies the sample service", () => {
  const response = createResponse("/");
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.service, "node-api");
});

test("unknown routes return 404", () => {
  const response = createResponse("/missing");
  assert.equal(response.statusCode, 404);
});
