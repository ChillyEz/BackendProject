import http from "node:http";
import {router} from "./modules/router.js";
import {logger} from "./modules/logger.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer((req, res) => {
    logger(req, res);
    router(req, res);
});

server.listen(PORT, () => {console.log(`server have started: http://localhost:${PORT}`)});
