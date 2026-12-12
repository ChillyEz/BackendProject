import http from "node:http";

const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer((req, res) => {
    res.end("server is running");
});

server.listen(PORT, () => {console.log(`server have started: http://localhost:${PORT}`)});
