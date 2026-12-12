export function validateGame(game) {
    const errors = {};

    if (!game || typeof game !== "object" || Array.isArray(game)) {
        return { body: "Invalid game object" };
    }

    if (typeof game.title !== "string" || !game.title.trim()) {
        errors.title = "Title must be a non-empty string";
    }

    if (typeof game.platform !== "string" || !game.platform.trim()) {
        errors.platform = "Platform must be a non-empty string";
    }

    if (!Number.isInteger(game.releaseYear) ||
        game.releaseYear < 1950 ||
        game.releaseYear > new Date().getFullYear()) {
        errors.releaseYear = "Invalid release year";
    }

    if (typeof game.genre !== "string" || !game.genre.trim()) {
        errors.genre = "Genre must be a non-empty string";
    }

    if (typeof game.completed !== "boolean") {
        errors.completed = "Completed must be a boolean";
    }

    return Object.keys(errors).length > 0 ? errors : null;
}