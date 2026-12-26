require('dotenv').config({ quiet: true });
const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const eventRoutes = require('./routes/eventRoutes');
const apiRoutes = require('./routes/apiRoutes');
const pageController = require('./controllers/pageController');
const apiController = require('./controllers/apiController');
const { createTables } = require('./db');

const app = express();
const port = 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use('/api', express.json());

app.use(pageRoutes);
app.use(contactRoutes);
app.use('/api/events', eventRoutes);
app.use('/api', apiRoutes);
app.use('/api', apiController.notFound);
app.use('/api', apiController.handleError);
app.use(pageController.notFound);

async function start() {
  try {
    await createTables();
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (err) {
    console.log('Could not connect to the database. Check DATABASE_URL in .env');
    console.log(err);
    process.exit(1);
  }
}

start();
