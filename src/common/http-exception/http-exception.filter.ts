import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import type { Response } from 'express';

interface ExceptionWithStack extends HttpException {
  stack?: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: ExceptionWithStack, host: ArgumentsHost) {
    const ctx = host.switchToHttp();

    const response = ctx.getResponse<Response>();

    const status = exception.getStatus?.() || 500;

    const message = exception.message || 'Internal server error';

    const stack = exception.stack || 'No stack trace';

    response.status(status).json({
      error: message,

      errorCode: status,

      timeExecution: new Date().toISOString(),

      errorStack: stack,
    });
  }
}
