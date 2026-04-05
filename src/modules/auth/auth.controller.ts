import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../middlewares/authenticate';
import AuthService from './auth.service';
import sendResponse from '../../utils/response';
import asyncHandler from '../../utils/asyncHandler';

import { RegisterInput, LoginInput } from '../../types';

export class AuthController {
  static register = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { name, email, password }: RegisterInput = req.body;
    const user = await AuthService.register({ name, email, password });
    const token = AuthService.generateToken(user);

    sendResponse(res, 201, 'User registered successfully', { user, token });
  });

  static login = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { email, password }: LoginInput = req.body;
    const result = await AuthService.login({ email, password });
    sendResponse(res, 200, 'Login successful', result);
  });

  static getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
    sendResponse(res, 200, 'Profile retrieved', { user: req.user });
  });
}

export default AuthController;
