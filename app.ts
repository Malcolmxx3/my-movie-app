import dotenv from 'dotenv'
dotenv.config();
import 'express-async-errors'

import express from 'express'
const app = express();

// inbuilt module
import  { dirname } from 'path'
import { fileURLToPath } from 'url'

// security modules
import cors from 'cors'
import morgan from 'morgan'

// project modules
import { connectDB } from './db/connect.js'
import movieRouter from './routes/movieRoute.js'
import { notFound } from './middleware/not-found.js'
import { errorMiddleware }  from './middleware/error-middleware.js'

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
const filename = fileURLToPath(import.meta.url);

app.use(cors()) 
app.use(morgan('tiny'))

app.use('/api/v1/trendingMovies', movieRouter)

app.use(express.static(dirname(filename) + '/public'));

app.get('*', (req, res) => {
  res.sendFile(dirname(filename) + '/public/index.html')
})

// error middlewares
app.use(notFound)
app.use(errorMiddleware);

const port = process.env.PORT || 3000;
const start = async () => {
  try {
    if (process.env.MONGO_URI) {
      await connectDB(process.env.MONGO_URI);
    }
    app.listen(port, () => console.log(`Server listening on port: ${port}`))
  } catch (err) {
    console.log(err);
  }
}

start();


