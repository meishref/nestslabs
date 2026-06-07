import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

interface ErrorWithStatus extends Error {
  status?: number;
  stack?: string;
}

interface SuccessResponse {
  message: string;
  responseCode: number;
  timeExecution: string;
  duration: string;
  data: any;
}

interface ErrorResponse {
  error: string;
  errorCode: number;
  timeExecution: string;
  duration: string;
  errorStack: string;
}

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<SuccessResponse> {
    const start = Date.now();
    const now = new Date().toISOString();

    return next.handle().pipe(
      map(
        (data: Record<string, any>): SuccessResponse => ({
          message: 'Success',
          responseCode: 200,
          timeExecution: now,
          duration: `${Date.now() - start} ms`,
          data,
        }),
      ),
      catchError((error: ErrorWithStatus) => {
        const errorResponse: ErrorResponse = {
          error: error.message || 'Unknown error',
          errorCode: error.status || 500,
          timeExecution: now,
          duration: `${Date.now() - start} ms`,
          errorStack: error.stack || 'No stack trace',
        };
        return throwError(() => errorResponse);
      }),
    );
  }
}
