import { Schema, model } from 'mongoose';

const MovieSchema = new Schema({
  searchTerm: {
    type: String,
  },
  count: {
    type: Number,
    default: 1
  },
  movie_id: {
    type: Number
  },
  poster_url: {
    type: String
  }
}, { timestamps: true })

export default model('Movie', MovieSchema);