const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Initialize SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './ecocamp.sqlite'
});

// Basic Model: Campsite
const Campsite = sequelize.define('Campsite', {
  title: DataTypes.STRING,
  category: DataTypes.STRING,
  price: DataTypes.INTEGER,
  capacityPerDay: DataTypes.INTEGER,
  description: DataTypes.TEXT
});

// Sync Database
sequelize.sync().then(() => {
  console.log('Database synced');
});

// Routes
app.get('/api/campsites', async (req, res) => {
  const campsites = await Campsite.findAll();
  res.json(campsites);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
