import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  /** Overloads: log(message) and log(message, obj) */
  log(message: string): void;
  log(message: string, obj: unknown): void;

  log(message: string, obj?: unknown): void {
    if (typeof obj === 'undefined') {
      console.log(`[LOG]`, message);
    } else {
      console.log(`[LOG]`, message, obj);
    }
  }
}
