CREATE TABLE IF NOT EXISTS clubs (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  event_date DATE NOT NULL,
  club_id INTEGER NOT NULL REFERENCES clubs(id)
);

INSERT INTO clubs (name, description)
SELECT * FROM (VALUES
  ('Chess club', 'Weekly games and tournaments for all levels'),
  ('Anime club', 'Movie nights, discussions and cosplay'),
  ('Robotics club', 'Building and programming robots')
) AS new_clubs
WHERE NOT EXISTS (SELECT 1 FROM clubs);

INSERT INTO events (title, location, event_date, club_id)
SELECT * FROM (VALUES
  ('Chess club tournament', 'Room 101', DATE '2027-02-10', 1),
  ('Anime club movie night', 'Main hall', DATE '2027-02-14', 2),
  ('Robotics club workshop', 'Lab 3', DATE '2027-02-20', 3)
) AS new_events
WHERE NOT EXISTS (SELECT 1 FROM events);
