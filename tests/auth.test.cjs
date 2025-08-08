const request = require('supertest');
const mongoose = require('mongoose');
const dbHandler = require('./db-handler.cjs');
const app = require('../server/app.cjs');
const User = require('../server/models/User.cjs');

beforeAll(async () => {
  await dbHandler.connect();
});

afterEach(async () => {
  await dbHandler.clearDatabase();
});

afterAll(async () => {
  await dbHandler.closeDatabase();
});

describe('Auth Endpoints', () => {
  describe('POST /api/auth/register', () => {
    it('should create a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          password: 'testpass123',
          role: 'user'
        });
      
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('message', 'User registered');
      
      // Verify user was created in database
      const user = await User.findOne({ username: 'testuser' });
      expect(user).toBeTruthy();
      expect(user.username).toBe('testuser');
      expect(user.role).toBe('user');
      // Verify password was hashed
      expect(user.password).not.toBe('testpass123');
    });

    it('should create an admin user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'adminuser',
          password: 'admin123',
          role: 'admin'
        });
      
      expect(res.statusCode).toBe(201);
      const user = await User.findOne({ username: 'adminuser' });
      expect(user.role).toBe('admin');
    });

    it('should not create a user with duplicate username', async () => {
      // Create first user
      await User.create({
        username: 'testuser',
        password: 'testpass123',
        role: 'user'
      });

      // Try to create duplicate user
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          password: 'different123',
          role: 'user'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should not create a user with missing required fields', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser'
          // missing password
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should validate role field', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          password: 'testpass123',
          role: 'invalid_role'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // Create test users before each login test
      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          password: 'testpass123',
          role: 'user'
        });

      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'adminuser',
          password: 'admin123',
          role: 'admin'
        });
    });

    it('should login with correct credentials - user', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'testuser',
          password: 'testpass123'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message', 'Login successful');
      expect(res.body).toHaveProperty('user');
      expect(res.body.user.username).toBe('testuser');
      expect(res.body.user.role).toBe('user');
    });

    it('should login with correct credentials - admin', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'adminuser',
          password: 'admin123'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.user.role).toBe('admin');
    });

    it('should not login with incorrect password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'testuser',
          password: 'wrongpass'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error', 'Invalid credentials');
    });

    it('should not login with non-existent user', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'nonexistent',
          password: 'testpass123'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error', 'User not found');
    });

    it('should not login with missing credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'testuser'
          // missing password
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should handle database errors during login', async () => {
      // Mock a database error
      jest.spyOn(User, 'findOne').mockImplementationOnce(() => {
        throw new Error('Database error');
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'testuser',
          password: 'testpass123'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });
});
