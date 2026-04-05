import { Response, NextFunction } from 'express';
import { AuthRequest } from './authenticate';
import ApiError from '../utils/ApiError';

const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.role) {
      return next(new ApiError(403, 'Forbidden'));
    }

    if (!roles.includes(req.user.role.name)) {
      return next(new ApiError(403, 'Forbidden'));
    }

    next();
  };
};

export default authorize;
