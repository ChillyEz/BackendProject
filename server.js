import http from "node:http";
import {router} from "./modules/router.js";
import {logger} from "./modules/logger.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer(async (req, res) => {
    logger(req, res);
    try{
        await router(req, res);
    } catch (error) {
        console.error(error);

        if(res.headersSent) {
            res.destroy();
            return;
        }

        res.writeHead(500, {"Content-Type": "application/json"});
        res.end(JSON.stringify({error: "Internal Server Error"}));
    }
});

server.listen(PORT, () => {console.log(`server have started: http://localhost:${PORT}`)});
