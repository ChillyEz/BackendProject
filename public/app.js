const gameForm = document.getElementById("game-form");
const filterForm = document.getElementById("filter-form");
const platformFilter = document.getElementById("platform-filter");
const tableBody = document.getElementById("games-table");
const message = document.getElementById("message");
const recordCount = document.getElementById("record-count");


function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError);
}


function renderGames(games) {
    tableBody.replaceChildren();

    for (const game of games) {
        const row = document.createElement("tr");

        const values = [
            game.title,
            game.platform,
            game.releaseYear,
            game.genre,
            game.completed ? "Yes" : "No"
        ];

        for (const value of values) {
            const cell = document.createElement("td");

            cell.textContent = value;
            row.appendChild(cell);
        }

        tableBody.appendChild(row);
    }

    recordCount.textContent = `Total records: ${games.length}`;
}


async function loadGames() {
    try {
        const platform = platformFilter.value.trim();

        const url = platform
            ? `/api/games?platform=${encodeURIComponent(platform)}`
            : "/api/games";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        renderGames(games);

    } catch (error) {
        showMessage(error.message, true);
    }
}


async function addGame(event) {
    event.preventDefault();

    const game = {
        title: document.getElementById("title").value.trim(),
        platform: document.getElementById("platform").value.trim(),
        releaseYear: Number(document.getElementById("releaseYear").value),
        genre: document.getElementById("genre").value.trim(),
        completed: document.getElementById("completed").checked
    };

    try {
        const response = await fetch("/api/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(game)
        });

        const result = await response.json();

        if (!response.ok) {
            let errorMessage = result.error || "Request failed";

            if (result.details) {
                for (const error of Object.values(result.details)) {
                    errorMessage += "\n" + error;
                }
            }

            showMessage(errorMessage, true);
            return;
        }

        showMessage(`Game added: ${result.title}`);

        gameForm.reset();
        platformFilter.value = "";

        await loadGames();

    } catch (error) {
        showMessage(error.message, true);
    }
}


gameForm.addEventListener("submit", addGame);

filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loadGames();
});

document.getElementById("reset-filter").addEventListener("click", () => {
    platformFilter.value = "";
    loadGames();
});

loadGames();