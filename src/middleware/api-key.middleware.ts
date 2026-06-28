import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    /** Logic to block a request based on something on the request
    * for example if the request has an invalid or missing API key in the headers */
   const apiKey = req.headers['x-api-key'];
   if (apiKey !== 'secret-key-123') {
    throw new UnauthorizedException('Invalid API key')
   }



    // if (!req.headers['x-api-key']) {
    //   return res.status(401).json({ error: 'API key is missing' });
    // }

    // if (req.headers['x-api-key'] !== '123456789') {
    //   return res.status(401).json({ error: 'Invalid API key' });
    // }
    next();
  }
}
