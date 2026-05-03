import http from "node:http";

const port = Number(process.env.PORT || 3000);

const server = http.createServer((_request, response) => {
  response.writeHead(200, { "content-type": "application/json" });
  response.end(JSON.stringify({
    ok: true,
    fixture: "opc-dockerfile-live-fixture",
  }));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`OPC Dockerfile fixture listening on ${port}`);
});
