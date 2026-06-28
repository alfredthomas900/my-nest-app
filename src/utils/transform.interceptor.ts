import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { LoggerService } from '../user/user.logger';
import { Request, Response } from 'express';
import { map, Observable } from 'rxjs';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor {
  constructor(private readonly loggerService: LoggerService) { }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest<Request>();

    this.loggerService.log(
      `TransformInterceptor : intercept :: START - processing request : ${request.method} ${request.url}`,
    );

    return next.handle().pipe(
      map((data: T) => {
        const response = httpContext.getResponse<Response>();
        const statusCode = response.statusCode ?? 200;

        this.loggerService.log(
          `TransformInterceptor : intercept :: START - transforming the response with status code : ${statusCode}`,
        );

        const result = {
          statusCode,
          message: 'Success',
          data
        }

        this.loggerService.log(
          `TransformInterceptor : intercept :: END - transformed the response with status code : ${statusCode}`,
          result,
        );

        return result;
      })
    )
  }
}
