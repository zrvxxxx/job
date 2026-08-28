import type { Response, NextFunction } from 'express';

type Controller = (req: any, res: Response, next: NextFunction) => Promise<void>;

const asyncHandler = (controller: Controller) => {
  return (req: any, res: Response, next: NextFunction) => {
    Promise.resolve(controller(req, res, next)).catch(next);
  };
};

export default asyncHandler;
