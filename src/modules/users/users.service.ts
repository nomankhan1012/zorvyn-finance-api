import { User, Role } from '../../models';
import ApiError from '../../utils/ApiError';
import { UpdateUserInput } from '../../types';

export class UsersService {
  static async getAllUsers(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const { count, rows } = await User.findAndCountAll({
      limit,
      offset,
      include: [{ model: Role, as: 'role', attributes: ['id', 'name'] }],
      attributes: { exclude: ['password'] },
      order: [['created_at', 'DESC']],
    });

    return {
      users: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  static async getUserById(id: string) {
    const user = await User.findByPk(id, {
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password'] },
    });
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  static async updateUser(id: string, { name, role_id, status }: UpdateUserInput) {
    const user = await User.findByPk(id);
    if (!user) throw new ApiError(404, 'User not found');

    if (role_id) {
      const role = await Role.findByPk(role_id);
      if (!role) throw new ApiError(400, 'Invalid role ID');
    }

    await user.update({ name, role_id, status });
    return user;
  }

  static async deleteUser(id: string) {
    const user = await User.findByPk(id);
    if (!user) throw new ApiError(404, 'User not found');

    await user.update({ status: 'inactive' });
    return user;
  }
}

export default UsersService;
