const http = require("node:http");
const { createResponse } = require("./app");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((request, response) => {
  const result = createResponse(new URL(request.url, "http://localhost").pathname);
  response.writeHead(result.statusCode, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(result.body));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Node API listening on port ${port}`);
});
