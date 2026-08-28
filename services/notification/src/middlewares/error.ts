import type { Request, Response, NextFunction } from 'express';

const error = (error: Error, _req: Request, _res: Response, _next: NextFunction) => {
  console.error(`[ERROR] ${error}`);
};

export default error;
