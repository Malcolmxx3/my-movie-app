import express from 'express'
import { StatusCodes } from 'http-status-codes'

type AppError = {
  statusCode: StatusCodes;
  code?: number;
  keyValue?: Record<string, any>;
  errors?: Record<string, { message: string }>;
  value?: string;
  message: string;
  name?: string;
}


type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

export const errorMiddleware = (err: AppError, req: Request, res: Response, next: NextFunction ) => {
  let customError = { 
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    msg: err.message || 'Something went wrong, please try again later'
  }

  if (err.name === 'ValidationError' && err.errors) {
    customError.msg = Object.values(err.errors)
      .map((item) => item.message)
      .join(',');
    customError.statusCode = 400;
  }
  if (err.code && err.code === 11000 && err.keyValue) {
    customError.msg = `Duplicate value entered for ${Object.keys(
      err.keyValue
    )} field, please choose another value`;
    customError.statusCode = 400;
  }
  if (err.name === 'CastError') {
    customError.msg = `No item found with id : ${err.value}`;
    customError.statusCode = 404;
  }

}
