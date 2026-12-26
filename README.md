# ClubHub

ClubHub is a website for university clubs. Clubs post their events, and students find events and sign up for them in one place.

This is Assignment 3 of our final project: the Express project from Assignment 2 now has a PostgreSQL database and a JSON API for clubs and events. The pages from Assignment 2 still work.

## Team

| Full name | Group |
|---|---|
| Mereikhan Sholanbayev | IT-2511 |
| Damir Kurmashev | IT-2511 |
| Zarina Kabdrakhmanova | IT-2511 |

## Install and run

You need Node.js 18 or newer and PostgreSQL installed.

1. Create the database in pgAdmin (Databases > Create > Database, name `clubhub`) or with SQL:

```
CREATE DATABASE clubhub;
```

2. Copy `.env.example` to a new file `.env` and replace `your_password` with your PostgreSQL password:

```
DATABASE_URL=postgres://postgres:your_password@localhost:5432/clubhub
```

3. Install the packages and start the server:

```
npm install
npm start
```

Then open http://localhost:3000 in the browser. The tables are created automatically when the server starts, and three example clubs and events are added if the tables are empty.

## Database

![ER diagram](docs/er-diagram.png)

One club has many events. `events.club_id` is a foreign key to `clubs.id`. The SQL is in `db/schema.sql`.

**clubs**

| Field | Type | Meaning |
|---|---|---|
| id | SERIAL, primary key | Club id |
| name | TEXT, unique | Club name |
| description | TEXT | What the club does |

**events**

| Field | Type | Meaning |
|---|---|---|
| id | SERIAL, primary key | Event id |
| title | TEXT | Event title |
| location | TEXT | Where it takes place |
| event_date | DATE | Date, `YYYY-MM-DD` |
| club_id | INTEGER, foreign key | Club that organizes the event |

## API routes

| Method | Route | What it does | Status |
|---|---|---|---|
| GET | `/api/events` | All events sorted by id, with the club name | 200 |
| GET | `/api/events/:id` | One event | 200, 400, 404 |
| POST | `/api/events` | Create an event | 201, 400 |
| PUT | `/api/events/:id` | Update an event | 200, 400, 404 |
| DELETE | `/api/events/:id` | Delete an event | 200, 400, 404 |
| GET | `/api/clubs` | All clubs | 200 |
| GET | `/api/info` | Project name, team and version | 200 |
| GET | `/api/external` | Current weather in Astana | 200, 502 |
| any | any other `/api/...` URL | JSON error | 404 |

JSON body for POST and PUT (all fields are required):

```
{
  "title": "Chess for beginners",
  "location": "Room 205",
  "event_date": "2027-03-01",
  "club_id": 1
}
```

All API errors look like `{ "error": "Invalid id" }`. Database errors return 500.

### External API

`/api/external` uses [Open-Meteo](https://open-meteo.com), a free weather API without a key. It returns the city, time, temperature (°C) and wind speed (km/h), so clubs can check the weather for outdoor events. If Open-Meteo does not answer, the route returns 502.

### Testing

Import `postman_collection.json` into Postman and run the collection while the server is running. It has 20 requests, including error cases.

## Page routes

| Method | Route | What it does | Status |
|---|---|---|---|
| GET | `/` | Home page: project, team, search box, upcoming events | 200 |
| GET | `/about` | Short info about the team and project | 200 |
| GET | `/contact` | Team contacts and a form with name, email and message | 200 |
| POST | `/contact` | Validates the form and saves the message to `data/messages.json` | 200, or 400 if a field is missing |
| GET | `/search?q=...` | Shows the value of the query parameter `q` | 200, or 400 if `q` is missing |
| GET | `/item/:id` | Shows the value of the route parameter `id` | 200 |
| any | any other URL | HTML 404 page | 404 |

## Project structure

```
ClubHub/
├── db/
│   ├── index.js                  connection pool, creates the tables
│   └── schema.sql                tables and example data
├── docs/er-diagram.png           ER diagram
├── routes/
│   ├── eventRoutes.js            /api/events
│   ├── apiRoutes.js              /api/clubs, /api/info, /api/external
│   ├── pageRoutes.js             /, /about, /search, /item/:id
│   └── contactRoutes.js          GET and POST /contact
├── controllers/
│   ├── eventController.js        CRUD and validation for events
│   ├── apiController.js          clubs, info, weather, API errors
│   ├── pageController.js         page handlers and the HTML 404 handler
│   └── contactController.js      form validation and saving messages
├── middleware/logger.js          logs method and URL of every request
├── views/                        HTML pages and layout.js
├── public/style.css              shared CSS
├── data/messages.json            saved contact messages
├── .env.example                  example of the .env file
├── postman_collection.json       Postman requests for the API
├── app.js                        sets up Express, middleware and routes
├── package.json
└── README.md
```

## Team contributions

| Member | Assignment 1 | Assignment 2 | Assignment 3 |
|---|---|---|---|
| Mereikhan Sholanbayev | Project setup, http server, request logging, README | Moved the project to Express: `app.js`, logger middleware, `package.json`, README | Database: `db/`, ER diagram, `.env` setup, `app.js`, README |
| Damir Kurmashev | 404 page | Page routes and controller, query and route parameters (`/search`, `/item/:id`), 404 handler, page layout, Home and About updates | Events CRUD API with JOIN and validation |
| Zarina Kabdrakhmanova | Home, About and Contact pages, shared CSS | Contact form, POST route and controller, validation with status 400, saving to `messages.json`, form styles | Clubs, info and weather routes, JSON errors, Postman collection |
