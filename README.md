# ClubHub

ClubHub is a website for university clubs. Clubs post their events, and students find events and sign up for them in one place.

This is Assignment 2 of our final project: the server from Assignment 1 is rewritten with Express.js. The code is organized into routes, controllers and middleware (MVC style), and contact form messages are saved to `data/messages.json`.

## Team

| Full name | Group |
|---|---|
| Mereikhan Sholanbayev | IT-2511 |
| Damir Kurmashev | IT-2511 |
| Zarina Kabdrakhmanova | IT-2511 |

## Install and run

You need Node.js installed.

```
cd ClubHub
npm install
npm start
```

Then open http://localhost:3000 in the browser. Every request is logged to the console with the time, method and URL.

## Routes

| Method | Route | What it does | Status |
|---|---|---|---|
| GET | `/` | Home page: project, team, search box, upcoming events | 200 |
| GET | `/about` | Short info about the team and project | 200 |
| GET | `/contact` | Team contacts and a form with name, email and message | 200 |
| POST | `/contact` | Validates the form and saves the message to `data/messages.json` | 200, or 400 if a field is missing |
| GET | `/search?q=...` | Shows the value of the query parameter `q` | 200, or 400 if `q` is missing |
| GET | `/item/:id` | Shows the value of the route parameter `id` | 200 |
| GET | `/style.css` | Shared stylesheet, served by `express.static()` | 200 |
| any | any other URL | 404 page | 404 |

## Project structure

```
ClubHub/
├── public/style.css              shared CSS, served by express.static()
├── views/
│   ├── index.html, about.html, contact.html, 404.html
│   └── layout.js                 builds pages for search, item and form results
├── routes/
│   ├── pageRoutes.js             /, /about, /search, /item/:id
│   └── contactRoutes.js          GET and POST /contact
├── controllers/
│   ├── pageController.js         page handlers and the 404 handler
│   └── contactController.js      form validation and saving messages
├── middleware/logger.js          logs method and URL of every request
├── data/messages.json            saved contact messages
├── app.js                        sets up Express, middleware and routes
├── package.json
├── .gitignore
└── README.md
```

## Team contributions

| Member | Assignment 1 | Assignment 2 |
|---|---|---|
| Mereikhan Sholanbayev | Project setup, http server, request logging, README | Moved the project to Express: `app.js`, logger middleware, `package.json`, README |
| Damir Kurmashev | 404 page | Page routes and controller, query and route parameters (`/search`, `/item/:id`), 404 handler, page layout, Home and About updates |
| Zarina Kabdrakhmanova | Home, About and Contact pages, shared CSS | Contact form, POST route and controller, validation with status 400, saving to `messages.json`, form styles |
