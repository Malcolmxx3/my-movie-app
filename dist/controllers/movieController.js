"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSearchCounts = exports.getTrendingMovies = void 0;
const http_status_codes_1 = require("http-status-codes");
const errors_1 = require("../errors");
const Movie_1 = __importDefault(require("../models/Movie"));
const getTrendingMovies = async (req, res) => {
    const movies = await Movie_1.default.find({}).limit(5).sort('-count');
    if (!movies) {
        throw new errors_1.NotFoundError('No movies found');
    }
    res.status(http_status_codes_1.StatusCodes.OK).json({ movies });
};
exports.getTrendingMovies = getTrendingMovies;
const updateSearchCounts = async (req, res) => {
    let movies;
    const { searchTerm, id, poster_path } = req.body;
    console.log(req.body);
    const movie = await Movie_1.default.findOne({ searchTerm });
    if (movie) {
        movie.count++;
        await movie.save();
    }
    else {
        movies = await Movie_1.default.create({
            searchTerm,
            count: 1,
            movie_id: id,
            poster_url: `https://image.tmdb.org/t/p/w500${poster_path}`
        });
    }
    res.status(http_status_codes_1.StatusCodes.CREATED).json({ movies });
};
exports.updateSearchCounts = updateSearchCounts;
