const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const pageController = require('./controllers/pageController');

const app = express();
const port = 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use(pageRoutes);
app.use(contactRoutes);
app.use(pageController.notFound);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
