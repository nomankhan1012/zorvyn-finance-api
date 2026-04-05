import { Request, Response, NextFunction } from 'express';
import * as yup from 'yup';
import ApiError from '../utils/ApiError';

const validate = (schema: yup.AnyObjectSchema) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedBody = await schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    req.body = validatedBody;
    next();
  } catch (error) {
    const validationError = error as yup.ValidationError;
    const message = validationError.inner.map((err) => `${err.path}: ${err.message}`).join(', ');
    next(new ApiError(400, message));
  }
};

export default validate;
