const request = require('supertest');
const app = require('../server');

describe('User API Endpoints', () => {
  describe('GET /api/users', () => {
    test('should fetch all users successfully', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    test('should return users with correct properties', async () => {
      const response = await request(app).get('/api/users');

      response.body.data.forEach(user => {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
      });
    });
  });

  describe('GET /api/users/:id', () => {
    test('should fetch a user by ID successfully', async () => {
      const response = await request(app)
        .get('/api/users/1')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id', 1);
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('email');
    });

    test('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/9999')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('User not found');
    });

    test('should handle invalid ID format gracefully', async () => {
      const response = await request(app)
        .get('/api/users/abc')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('POST /api/users', () => {
    test('should create a new user successfully', async () => {
      const newUser = {
        name: 'Charlie',
        email: 'charlie@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(newUser.name);
      expect(response.body.data.email).toBe(newUser.email);
    });

    test('should return 400 if name is missing', async () => {
      const invalidUser = {
        email: 'test@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.error).toBe('Name and email are required');
    });

    test('should return 400 if email is missing', async () => {
      const invalidUser = {
        name: 'Test User'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.error).toBe('Name and email are required');
    });

    test('should return 400 if both name and email are missing', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
    });

    test('should accept JSON content type', async () => {
      const newUser = {
        name: 'David',
        email: 'david@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .set('Content-Type', 'application/json')
        .send(newUser)
        .expect(201);

      expect(response.headers['content-type']).toMatch(/json/);
    });
  });

  describe('PUT /api/users/:id', () => {
    test('should update a user successfully', async () => {
      const updates = {
        name: 'Alice Updated',
        email: 'alice.updated@example.com'
      };

      const response = await request(app)
        .put('/api/users/1')
        .send(updates)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data.name).toBe(updates.name);
      expect(response.body.data.email).toBe(updates.email);
    });

    test('should update only name if email is not provided', async () => {
      const updates = {
        name: 'Alice Updated Again'
      };

      const response = await request(app)
        .put('/api/users/1')
        .send(updates)
        .expect(200);

      expect(response.body.data.name).toBe(updates.name);
    });

    test('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .put('/api/users/9999')
        .send({ name: 'Test' })
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.error).toBe('User not found');
    });
  });

  describe('DELETE /api/users/:id', () => {
    test('should delete a user successfully', async () => {
      const response = await request(app)
        .delete('/api/users/2')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id', 2);
    });

    test('should return 404 when deleting non-existent user', async () => {
      const response = await request(app)
        .delete('/api/users/9999')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.error).toBe('User not found');
    });

    test('should not be able to delete same user twice', async () => {
      // First delete should succeed
      await request(app)
        .delete('/api/users/1')
        .expect(200);

      // Second delete should fail
      const response = await request(app)
        .delete('/api/users/1')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('GET /api/health', () => {
    test('should return health check status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
    });
  });

  describe('404 Handler', () => {
    test('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
    });
  });
});
