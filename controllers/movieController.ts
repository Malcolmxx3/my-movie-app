import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'
import { NotFoundError } from '../errors/index.js'
import Movie from '../models/Movie.js'

const getTrendingMovies = async (req: Request, res: Response) => {

  const movies = await Movie.find({}).limit(5).sort('-count');
  if (!movies) {
    throw new NotFoundError('No movies found')
  }

  res.status(StatusCodes.OK).json({ movies })
}

const updateSearchCounts = async (req: Request, res: Response) => {
  let movies;

  const { searchTerm, id, poster_path } : { searchTerm: string; id: number; poster_path: string } = req.body;
  console.log(req.body);

  const movie = await Movie.findOne({ searchTerm })

  if (movie) {
    movie.count++
    await movie.save();
  } else {
    movies = await Movie.create({
      searchTerm,
      count: 1,
      movie_id: id,
      poster_url: `https://image.tmdb.org/t/p/w500${poster_path}`
    })
  }

  res.status(StatusCodes.CREATED).json({ movies });
}

export { getTrendingMovies, updateSearchCounts }