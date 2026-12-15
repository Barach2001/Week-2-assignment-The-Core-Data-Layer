import { ArgumentsHost, Catch, ConflictException, ExceptionFilter } from '@nestjs/common';
import { MongoServerError } from 'mongodb';

@Catch()
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    if (exception instanceof MongoServerError && exception.code === 11000) {
      const response = host.switchToHttp().getResponse();
      response.status(409).json({ statusCode: 409, message: 'A record with this value already exists', error: 'Conflict' });
      return;
    }
    throw exception;
  }
}