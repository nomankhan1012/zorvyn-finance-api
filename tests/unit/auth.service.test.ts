import AuthService from '@/modules/auth/auth.service';
import { User, Role } from '@/models';
import ApiError from '@/utils/ApiError';

jest.mock('@/models');

describe('AuthService Unit Tests', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  describe('register', () => {
    it('should throw error if user already exists', async () => {
      (User.findOne as jest.Mock).mockImplementationOnce(() => Promise.resolve({ email: 'test@test.com' }));
      
      await expect(AuthService.register({ name: 'Test User', email: 'test@test.com', password: 'password123' }))
        .rejects.toThrow(ApiError);
    });

    it('should assign Admin role to the first user', async () => {
      (User.findOne as jest.Mock).mockImplementationOnce(() => Promise.resolve(null));
      (User.count as jest.Mock).mockImplementationOnce(() => Promise.resolve(0));
      (Role.findOne as jest.Mock).mockImplementationOnce(() => Promise.resolve({ id: 1, name: 'admin' }));
      (User.create as jest.Mock).mockImplementationOnce(() => Promise.resolve({ id: 'uuid', email: 'test@test.com', role_id: 1 }));

      const user = await AuthService.register({ name: 'Test User', email: 'test@test.com', password: 'password' });
      
      expect(user.role_id).toBe(1);
      expect(Role.findOne).toHaveBeenCalledWith({ where: { name: 'admin' } });
    });
  });
});
