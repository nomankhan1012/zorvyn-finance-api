import request from 'supertest';
import app from '../src/app';
import { sequelize, Role, User } from '../src/models';

let adminToken: string;
let viewerToken: string;

beforeAll(async () => {
  await sequelize.sync({ force: true });
  
  const adminRole = await Role.create({ name: 'admin' });
  const viewerRole = await Role.create({ name: 'viewer' });

  await request(app).post('/api/v1/auth/register').send({
    name: 'Admin',
    email: 'admin@test.com',
    password: 'password123'
  });
  const adminLogin = await request(app).post('/api/v1/auth/login').send({
    email: 'admin@test.com',
    password: 'password123'
  });
  adminToken = adminLogin.body.data.token;

  await User.create({
    name: 'Viewer',
    email: 'viewer@test.com',
    password: 'password123',
    role_id: viewerRole.id
  });
  const viewerLogin = await request(app).post('/api/v1/auth/login').send({
    email: 'viewer@test.com',
    password: 'password123'
  });
  viewerToken = viewerLogin.body.data.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Dashboard Endpoints', () => {
  it('should allow Admin to view dashboard summary', async () => {
    const res = await request(app)
      .get('/api/v1/dashboard/summary')
      .set('Authorization', `Bearer ${adminToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('income');
  });

  it('should block Viewer from viewing dashboard summary', async () => {
    const res = await request(app)
      .get('/api/v1/dashboard/summary')
      .set('Authorization', `Bearer ${viewerToken}`);
    
    expect(res.statusCode).toEqual(403);
  });
});
