import { getAll, getById, create } from "./storage.js";
import { validateGame } from "./validator.js";
import { readFile } from "node:fs/promises";
import path from "node:path";

const publicPath = path.join(import.meta.dirname, "..", "public");

const staticFiles = {
    "/": {
        file: "index.html",
        type: "text/html"
    },
    "/style.css": {
        file: "style.css",
        type: "text/css"
    },
    "/app.js": {
        file: "app.js",
        type: "text/javascript"
    }
};
export async function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const pathname = url.pathname;
    if(req.method === "GET" && pathname === "/api/games")
    {
        const games = await getAll();
        const params = url.searchParams;
        const query = params.get("platform");

        
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        if(query){
            const filteredGames = games.filter( (game) =>{
                return game.platform.toLowerCase().includes(query.toLowerCase());
            })
            res.end(JSON.stringify(filteredGames));
        }else{
            res.end(JSON.stringify(games));
        }
    }else if (req.method === "GET" && /^\/api\/games\/([a-zA-Z0-9-]+)$/.test(pathname))
    {
        
        const requestId = pathname.slice("/api/games/".length); // сделать лютый regexp чек
        const game = await getById(requestId);
        // console.log(requestId);
        // console.log(game);
        if (game){
            res.setHeader("Content-Type", "application/json");
            res.statusCode = 200;
            res.end(JSON.stringify(game));
        }else{
            res.statusCode = 404;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({error: "Game not found"}));
        }
    }else if (req.method === "POST" && pathname === "/api/games")
    {
        req.setEncoding("utf8");
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;});

        req.on("end", async () => {
            let Postgame;
            try{
                Postgame = JSON.parse(body);
            }catch (error){
                res.writeHead(400, {"Content-Type": "application/json"});
                res.end(JSON.stringify({error: "Invalid JSON"}));
                return;
            }

            const errors = validateGame(Postgame);
            if (errors){
                res.writeHead(400, {"Content-Type": "application/json"});
                res.end(JSON.stringify({error: "Validation failed", details: errors}));
                return;
            }
            
            try {
                const newGame = await create(Postgame);

                res.writeHead(201, {"Content-Type": "application/json"});
                res.end(JSON.stringify(newGame));


            } catch (error) {
                console.error(error);

                res.writeHead(500, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({
                    error: "Internal Server Error"
                }));
            }
        });
    }else if (req.method === "GET" && Object.hasOwn(staticFiles, pathname)) 
        {const {file, type } = staticFiles[pathname];
        const content = await readFile(path.join(publicPath, file));

        res.writeHead(200, { "Content-Type": type});
        res.end(content);
    }else if (pathname == "/api/games") 
    {
        res.writeHead(405, {"Content-Type": "application/json",
                            "Allow": "Get, Post"
        });
        res.end(JSON.stringify({error: "Method Not Allowed"}));
    }else if (/^\/api\/games\/(a-zA-Z0-9-]+)$/.test(pathname))
    {
        res.writeHead(405, {"Content-Type": "application/json",
                            "Allow": "Get"
        });
        res.end(JSON.stringify({error: "Method Not Allowed"}));
    }else{
        if(pathname.startsWith("/api/")) {
            res.writeHead(405, {"Content-Type": "application/json",});
            res.end(JSON.stringify({error: "Not Found"}));
        }else {
            const content = await readFile(path.join(publicPath, "404.html"))
            res.writeHead(404, {"Content-Type": "text/html",});
            res.end(content);

        }
    }
}