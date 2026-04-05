import request from 'supertest';
import app from '../src/app';
import { sequelize, User, Role } from '../src/models';

let adminToken: string;
let viewerToken: string;

beforeAll(async () => {
  await sequelize.sync({ force: true });
  
  // Create Roles
  const adminRole = await Role.create({ name: 'admin', description: 'Admin' });
  const viewerRole = await Role.create({ name: 'viewer', description: 'Viewer' });

  // Create Admin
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

  // Create Viewer
  const viewer = await User.create({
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

describe('Records Endpoints', () => {
  let recordId: string;

  it('should allow Admin to create a record', async () => {
    const res = await request(app)
      .post('/api/v1/records')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        amount: 1000,
        type: 'income',
        category: 'Salary',
        date: '2026-01-01',
        description: 'Monthly Salary'
      });
    
    expect(res.statusCode).toEqual(201);
    recordId = res.body.data.id;
  });

  it('should block Viewer from creating a record', async () => {
    const res = await request(app)
      .post('/api/v1/records')
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({
        amount: 500,
        type: 'expense',
        category: 'Food',
        date: '2026-01-02'
      });
    
    expect(res.statusCode).toEqual(403);
  });

  it('should allow everyone to view records', async () => {
    const res = await request(app)
      .get('/api/v1/records')
      .set('Authorization', `Bearer ${viewerToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should allow filtering records by type', async () => {
    const res = await request(app)
      .get('/api/v1/records?type=income')
      .set('Authorization', `Bearer ${viewerToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.every((r: any) => r.type === 'income')).toBe(true);
  });

  it('should allow Admin to delete a record', async () => {
    const res = await request(app)
      .delete(`/api/v1/records/${recordId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    
    expect(res.statusCode).toEqual(200);
  });
});
