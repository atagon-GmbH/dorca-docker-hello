const http = require("node:http");

const port = 8080;

http.createServer((req, res) => {
    if (req.url === "/health") {
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify({status: "ok"}));
        return;
    }

    res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
    res.end(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Dorca Cloud Docker demo</title></head>
<body style="font-family: system-ui; max-width: 40rem; margin: 4rem auto;">
  <h1>Hello from Docker</h1>
  <p>Deployed with Dorca Cloud.</p>
</body>
</html>`);
}).listen(port, "0.0.0.0", () => {
    console.log(`Listening on ${port}`);
});
