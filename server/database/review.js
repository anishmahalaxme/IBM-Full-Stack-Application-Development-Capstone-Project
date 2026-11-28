const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  dealership: { type: Number, required: true, index: true },
  review: { type: String, required: true },
  purchase: { type: Boolean, required: true },
  purchase_date: { type: String, required: true },
  car_make: { type: String, required: true },
  car_model: { type: String, required: true },
  car_year: { type: Number, required: true },
  sentiment: { type: String, default: "neutral" }
});
module.exports = mongoose.model('reviews', schema);
