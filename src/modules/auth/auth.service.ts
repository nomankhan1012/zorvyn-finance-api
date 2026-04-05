import jwt from 'jsonwebtoken';
import { User, Role } from '@/models';
import ApiError from '../../utils/ApiError';
import { RegisterInput, LoginInput, JwtPayload } from '../../types';

export class AuthService {
  static async register({ name, email, password }: RegisterInput) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new ApiError(400, 'User already exists');
    }

    const userCount = await User.count();
    const roleName = userCount === 0 ? 'admin' : 'viewer';
    const role = await Role.findOne({ where: { name: roleName } });

    if (!role) {
      throw new ApiError(500, 'Role not found. Please run seed script.');
    }

    const user = await User.create({
      name,
      email,
      password,
      role_id: role.id,
    });

    return user;
  }

  static async login({ email, password }: LoginInput) {
    const user = await User.findOne({
      where: { email },
      include: [{ model: Role, as: 'role' }],
    });

    if (!user || !(await user.comparePassword(password))) {
      throw new ApiError(401, 'Invalid email or password');
    }

    if (user.status === 'inactive') {
      throw new ApiError(401, 'Account is inactive');
    }

    const token = this.generateToken(user);
    return { user, token };
  }

  static generateToken(user: User) {
    const payload: JwtPayload = { id: user.id, email: user.email };
    return jwt.sign(
      payload,
      process.env.JWT_SECRET as string,
      { expiresIn: process.env.JWT_EXPIRES_IN as any }
    );
  }
}

export default AuthService;
