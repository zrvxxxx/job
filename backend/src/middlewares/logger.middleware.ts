import type { Response, Request, NextFunction } from 'express';

const logger = (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  const { method, originalUrl } = req;

  const startTime = Date.now();

  console.log({
    type: 'request',
    method,
    url: originalUrl,
  });

  res.on('finish', () => {
    const { statusCode } = res;
    const processingTime = Date.now() - startTime;

    console.log({
      type: 'response',
      method,
      url: originalUrl,
      statusCode,
      processingTime,
    });
  });

  next();
};

export default logger;
