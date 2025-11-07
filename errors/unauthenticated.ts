import { StatusCodes } from "http-status-codes";
import { CustomError } from './custom-error.js'

export class UnauthenticatedError extends CustomError {
  statusCode: StatusCodes;

  constructor(message: string) {
    super(message);
    this.statusCode = StatusCodes.UNAUTHORIZED;
  }
}

