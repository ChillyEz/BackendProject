import http from "node:http";
import {router} from "./modules/router.js"
const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer((req, res) => router(req , res ));

server.listen(PORT, () => {console.log(`server have started: http://localhost:${PORT}`)});
