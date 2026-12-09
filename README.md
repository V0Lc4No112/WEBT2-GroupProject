# ClubHub

ClubHub is a website for university clubs. Clubs post their events, and students find events and sign up for them in one place.

This is Assignment 1 of our final project: a server built with Node.js and only its built-in modules (`http`, `fs`, `path`). Express is not used.

## Team

| Full name | Group |
|---|---|
| Mereikhan Sholanbayev | IT-2511 |
| Damir Kurmashev | IT-2511 |
| Zarina Kabdrakhmanova | IT-2511 |

## Install and run

You need Node.js installed. The project has no dependencies, so `npm install` is not needed.

```
cd ClubHub
npm start
```

Then open http://localhost:3000 in the browser. Every request is logged to the console as method and URL.

## Routes

| Route | Page | Status |
|---|---|---|
| `/` | Home: project name, description, team, planned features | 200 |
| `/about` | Short info about the team and project | 200 |
| `/contact` | Team emails and GitHub links | 200 |
| `/style.css` | Shared stylesheet (`text/css`) | 200 |
| any other URL | 404 page | 404 |

Only GET requests are allowed; other methods get `405 Method Not Allowed`. If a file cannot be read, the server returns `500 Internal Server Error`.

## Project structure

```
ClubHub/
├── public/style.css
├── views/index.html, about.html, contact.html, 404.html
├── server.js
├── package.json
├── .gitignore
└── README.md
```

