import request from 'supertest';
import app from '../src/app';
import { sequelize, Role } from '../src/models';

beforeAll(async () => {
  await sequelize.sync({ force: true });
  await Role.bulkCreate([
    { name: 'admin', description: 'Administrator' },
    { name: 'viewer', description: 'Viewer' }
  ]);
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('user');
    expect(res.body.data).toHaveProperty('token');
  });

  it('should login an existing user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123',
      });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('token');
    return res.body.data.token;
  });

  it('should fail to login with wrong password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@example.com',
        password: 'wrongpassword',
      });
    
    expect(res.statusCode).toEqual(401);
  });

  it('should get current user profile', async () => {
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123',
      });
    
    const token = loginRes.body.data.token;

    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.user.email).toEqual('test@example.com');
  });
});
