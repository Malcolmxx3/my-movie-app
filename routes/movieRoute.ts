import express from 'express'
const router = express.Router();

import { getTrendingMovies, updateSearchCounts } from '../controllers/movieController.js';

router.route('/').get(getTrendingMovies)
router.route('/updateSearchCounts').post(updateSearchCounts)

export default router