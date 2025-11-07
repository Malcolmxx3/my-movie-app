import { StatusCodes } from "http-status-codes";
import { CustomError } from './custom-error.js'

export class BadRequestError extends CustomError {
  statusCode: StatusCodes;
  
  constructor(message: string) {
    super(message);
    this.statusCode = StatusCodes.BAD_REQUEST;
  }
}

