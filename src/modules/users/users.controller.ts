import { Response } from 'express';
import { AuthRequest } from '../../middlewares/authenticate';
import UsersService from './users.service';
import sendResponse from '../../utils/response';
import asyncHandler from '../../utils/asyncHandler';

import { UpdateUserInput } from '../../types';

export class UsersController {
  static getAllUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const result = await UsersService.getAllUsers(page, limit);
    sendResponse(res, 200, 'Users retrieved', result.users, {
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  });

  static getUserById = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const user = await UsersService.getUserById(id);
    sendResponse(res, 200, 'User retrieved', user);
  });

  static updateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { name, role_id, status }: UpdateUserInput = req.body;
    const user = await UsersService.updateUser(id, { name, role_id, status });
    sendResponse(res, 200, 'User updated', user);
  });

  static deleteUser = asyncHandler(async (req: AuthRequest, res: Response) => {
    await UsersService.deleteUser(req.params.id);
    sendResponse(res, 200, 'User deactivated');
  });
}

export default UsersController;
