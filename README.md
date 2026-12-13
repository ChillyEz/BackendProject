# Video Game Collection

Web Technologies 2 (Back End) — Assignment 1

## Project Description

Video Game Collection is a simple web application for managing a personal collection of video games. Users can view games, filter them by platform, and add new records without reloading the page.

The backend is implemented using built-in Node.js modules without Express or other web frameworks.

## Technologies

- Node.js
- ES Modules
- HTML5
- CSS3
- Vanilla JavaScript
- JSON file storage
- Git and GitHub

## Installation and Running

Start the application:

```bash
npm start
```

For development mode with automatic restart:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

The default port is 3000. It can be changed using the PORT environment variable.

## Project Structure

```text
assignment1/
├── server.js
├── package.json
├── README.md
├── modules/
│   ├── storage.js
│   ├── router.js
│   ├── validator.js
│   └── logger.js
├── data/
│   └── games.json
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── 404.html
└── logs/
    └── requests.log
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/games | Get all games |
| GET | /api/games?platform=PC | Filter games by platform |
| GET | /api/games/:id | Get a game by ID |
| POST | /api/games | Create a new game |

## Data Model

```json
{
    "id": "1",
    "title": "Minecraft",
    "platform": "PC",
    "releaseYear": 2011,
    "genre": "Sandbox",
    "completed": false
}
```

New identifiers are generated automatically on the server using UUID.

## Error Handling

- 400 Bad Request — invalid JSON or validation errors.
- 404 Not Found — unknown route or game.
- 405 Method Not Allowed — unsupported HTTP method.
- 500 Internal Server Error — unexpected server-side error.

## Features

- Asynchronous file operations.
- Automatic creation of a missing data file.
- Server-side input validation.
- Case-insensitive platform filtering.
- Server-generated unique identifiers.
- Static file serving.
- Centralized error handling.
- Custom 404 page.
- Request logging to the terminal and a log file.
- Dynamic frontend updates using the Fetch API.

## Dependencies

The project uses built-in Node.js modules and does not require external npm packages.