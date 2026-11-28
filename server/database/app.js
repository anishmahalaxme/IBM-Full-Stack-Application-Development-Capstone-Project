const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3030;

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

const dataDir = path.join(__dirname, 'data');
const reviewsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'reviews.json'), 'utf8'));
const dealersData = JSON.parse(fs.readFileSync(path.join(dataDir, 'dealerships.json'), 'utf8'));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://mongo_db:27017/dealershipsDB');

const Reviews = require('./review');
const Dealerships = require('./dealership');

mongoose.connection.once('open', async () => {
  try {
    if (await Dealerships.countDocuments() === 0) await Dealerships.insertMany(dealersData.dealerships);
    if (await Reviews.countDocuments() === 0) await Reviews.insertMany(reviewsData.reviews);
    console.log('MongoDB connected and seed data checked');
  } catch (err) {
    console.error('Seed error:', err);
  }
});

app.get('/', (_req, res) => res.send('Welcome to the Dealership API'));

app.get('/fetchReviews', async (_req, res) => {
  try { res.json(await Reviews.find()); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/fetchReviews/dealer/:id', async (req, res) => {
  try { res.json(await Reviews.find({ dealership: Number(req.params.id) })); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/fetchDealers', async (_req, res) => {
  try { res.json(await Dealerships.find()); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/fetchDealers/:state', async (req, res) => {
  try {
    const state = req.params.state;
    const filter = state.toLowerCase() === 'all' ? {} : { state: new RegExp('^' + state + '$', 'i') };
    res.json(await Dealerships.find(filter));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/fetchDealer/:id', async (req, res) => {
  try { res.json(await Dealerships.find({ id: Number(req.params.id) })); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/insert_review', async (req, res) => {
  try {
    const latest = await Reviews.findOne().sort({ id: -1 });
    const review = await Reviews.create({ ...req.body, id: latest ? latest.id + 1 : 1 });
    res.status(201).json(review);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(port, () => console.log('Server is running on port ' + port));
