// server.js
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const path = require('path');

require('dotenv').config();

const offerRoutes = require('./src/routes/offer');
const leadsRoutes = require('./src/routes/leads');
const scoreRoutes = require('./src/routes/score');

app.use(express.json());

// mount routes
app.use('/offer', offerRoutes);
app.use('/leads', leadsRoutes);
app.use('/score', scoreRoutes);

// simple health
app.get('/', (req, res) => res.json({ ok: true }));

// connect to mongo and start
const MONGO = process.env.MONGO_URI
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    if (process.env.VERCEL) {
      // when deployed as serverless, don't start listener here
      console.log('Mongo connected (serverless environment).');
    } else {
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    }
  })
  .catch(err => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });

// Export for serverless (vercel)
module.exports = app;
