import type { Response, Request, NextFunction } from 'express';

const errorMiddleware = (_error: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(400).json({
    success: false,
  });
};

export default errorMiddleware;
