import type { Response, Request, NextFunction } from 'express';

type Controller = (req: Request, res: Response, next: NextFunction) => Promise<void>;

const asyncHandler = (controller: Controller) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(controller(req, res, next)).catch(next);
  };
};

export default asyncHandler;
