"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const MovieSchema = new mongoose_1.Schema({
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
}, { timestamps: true });
exports.default = (0, mongoose_1.model)('Movie', MovieSchema);
