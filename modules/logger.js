import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";


const logsPath = path.join(import.meta.dirname, "..", "logs");
const logFile = path.join(logsPath, "requests.log");

export function logger(req, res){
    const start = Date.now();

    res.on("finish", async () =>{
        const duration = Date.now() - start;
        const time = new Date().toISOString();

        const line = `[${time}] ${req.method} ${req.url} ${res.statusCode} ${duration}ms`;

        console.log(line);

        try {
            await mkdir(logsPath, {recursive: true});
            await appendFile(logFile, line + "\n", "utf8");
        }catch (error){
            console.log("[Logging Error]: ", error);
        }
    });
}