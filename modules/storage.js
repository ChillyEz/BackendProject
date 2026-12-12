import {readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const filePath = path.join(import.meta.dirname,"..", "data", "games.json");

export async function getAll() {
    try{
        const file = await readFile(filePath, "utf8");
        const games = JSON.parse(file);
    
        return games;
    }catch (error){
        if (error.code === "ENOENT"){
            let content = [];
            await writeFile(filePath, JSON.stringify(content), "utf8");
            return [];
        }
        else {
            throw error;
        }
    }
}


export async function getById(id) {
    const games = await getAll();
    return games.find((game) => {
        return game.id === String(id);

    })
}
export async function saveAll(data) {
    
    const content = JSON.stringify(data,null,2)
    await writeFile(filePath, content, "utf8");
}


export async function create(game) {
    const games = await getAll();
    game.id = randomUUID();
    games.push(game);
    await saveAll(games);
    return game;
}
// const test = await create({"title": "wow"}); 
// console.log(test);