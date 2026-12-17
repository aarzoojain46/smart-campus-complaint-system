const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const connectDB = require('../config/db');
const User = require('../models/User');

// Tests use their own database, which is deleted afterwards
const TEST_URI = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/smart_campus_test';
process.env.JWT_SECRET = 'test-only-secret';

const tokens = {};
const ids = {};
const as = (who) => ({ Authorization: `Bearer ${tokens[who]}` });
const newComplaint = { title: 'Fan is broken', description: 'The fan in my room does not spin.', category: 'Hostel', priority: 'High' };

beforeAll(async () => {
  await connectDB(TEST_URI);
  // Safety check before deleting anything
  if (!mongoose.connection.name.endsWith('_test')) throw new Error('Test database name must end with _test');
  await mongoose.connection.dropDatabase();
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  await User.create({ name: 'Admin', email: 'admin@test.com', password: 'Password@1', role: 'ADMIN' });
});

afterAll(async () => {
  if (mongoose.connection.name?.endsWith('_test')) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

async function login(who, email) {
  const res = await request(app).post('/api/auth/login').send({ email, password: 'Password@1' });
  expect(res.status).toBe(200);
  tokens[who] = res.body.data.token;
  ids[who] = res.body.data.user._id;
}

describe('authentication', () => {
  test('registers students and ignores a requested role', async () => {
    for (const name of ['alice', 'bob']) {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name, email: `${name}@test.com`, password: 'Password@1', role: 'ADMIN' });
      expect(res.status).toBe(201);
      expect(res.body.data.user.role).toBe('STUDENT');
      expect(res.body.data.user.password).toBeUndefined();
    }
    const saved = await User.findOne({ email: 'alice@test.com' }).select('+password');
    expect(saved.password).not.toBe('Password@1');
  });

  test('rejects duplicate email, bad input and wrong password', async () => {
    const duplicate = await request(app).post('/api/auth/register').send({ name: 'Al', email: 'ALICE@test.com', password: 'Password@1' });
    expect(duplicate.status).toBe(409);
    const invalid = await request(app).post('/api/auth/register').send({ name: 'x', email: 'bad', password: '1' });
    expect(invalid.status).toBe(400);
    const wrong = await request(app).post('/api/auth/login').send({ email: 'alice@test.com', password: 'nope-nope' });
    expect(wrong.status).toBe(401);
    const injection = await request(app).post('/api/auth/login').send({ email: { $ne: null }, password: 'x' });
    expect(injection.status).toBe(400);
  });

  test('logs in every role and returns the current user', async () => {
    await login('admin', 'admin@test.com');
    await login('alice', 'alice@test.com');
    await login('bob', 'bob@test.com');
    const staff = await request(app).post('/api/admin/staff').set(as('admin')).send({ name: 'Sam', email: 'sam@test.com', password: 'Password@1' });
    expect(staff.status).toBe(201);
    await login('staff', 'sam@test.com');
    const me = await request(app).get('/api/auth/me').set(as('alice'));
    expect(me.body.data.email).toBe('alice@test.com');
  });
});

describe('complaint workflow', () => {
  test('a student submits and views a complaint', async () => {
    const res = await request(app).post('/api/complaints').set(as('alice')).send(newComplaint);
    expect(res.status).toBe(201);
    expect(res.body.data.complaintId).toMatch(/^CMP-\d{4}-/);
    ids.complaint = res.body.data._id;
    const mine = await request(app).get('/api/complaints/my').set(as('alice'));
    expect(mine.body.pagination.total).toBe(1);
  });

  test('blocks unauthorized access', async () => {
    const url = `/api/complaints/${ids.complaint}`;
    expect((await request(app).get(url)).status).toBe(401);
    expect((await request(app).get(url).set({ Authorization: 'Bearer junk' })).status).toBe(401);
    expect((await request(app).get(url).set(as('bob'))).status).toBe(403);
    expect((await request(app).get(url).set(as('staff'))).status).toBe(403);
    expect((await request(app).get(`${url}/comments`).set(as('bob'))).status).toBe(403);
    expect((await request(app).post(`${url}/comments`).set(as('bob')).send({ message: 'hi' })).status).toBe(403);
    expect((await request(app).get('/api/admin/users').set(as('alice'))).status).toBe(403);
    expect((await request(app).get('/api/admin/dashboard').set(as('staff'))).status).toBe(403);
    expect((await request(app).patch(`${url}/status`).set(as('alice')).send({ status: 'Resolved' })).status).toBe(403);
    expect((await request(app).delete(url).set(as('alice'))).status).toBe(403);
  });

  test('admin lists complaints and assigns staff', async () => {
    const list = await request(app).get('/api/complaints').set(as('admin'));
    expect(list.body.data[0].submittedBy.name).toBe('alice');
    const res = await request(app).patch(`/api/complaints/${ids.complaint}/assign`).set(as('admin')).send({ staffId: ids.staff });
    expect(res.status).toBe(200);
    expect(res.body.data.assignedTo.name).toBe('Sam');
  });

  test('staff sees the assignment and resolves it with notes', async () => {
    const list = await request(app).get('/api/staff/assigned-complaints').set(as('staff'));
    expect(list.body.pagination.total).toBe(1);
    const url = `/api/staff/complaints/${ids.complaint}/status`;
    const started = await request(app).patch(url).set(as('staff')).send({ status: 'In Progress' });
    expect(started.body.data.status).toBe('In Progress');
    expect((await request(app).patch(url).set(as('staff')).send({ status: 'Rejected', resolutionNotes: 'no' })).status).toBe(403);
    expect((await request(app).patch(url).set(as('staff')).send({ status: 'Resolved' })).status).toBe(400);
    const done = await request(app).patch(url).set(as('staff')).send({ status: 'Resolved', resolutionNotes: 'Motor replaced' });
    expect(done.body.data.resolvedAt).toBeTruthy();
    const stats = await request(app).get('/api/staff/dashboard').set(as('staff'));
    expect(stats.body.data.resolved).toBe(1);
  });

  test('participants can add and read comments', async () => {
    const url = `/api/complaints/${ids.complaint}/comments`;
    for (const who of ['alice', 'staff', 'admin']) {
      expect((await request(app).post(url).set(as(who)).send({ message: `from ${who}` })).status).toBe(201);
    }
    expect((await request(app).get(url).set(as('alice'))).body.data).toHaveLength(3);
  });

  test('filters, searches and paginates', async () => {
    await request(app).post('/api/complaints').set(as('bob')).send({ ...newComplaint, title: 'Router (dead)', category: 'Wi-Fi / Internet', priority: 'Low' });
    const get = (query) => request(app).get('/api/admin/complaints').query(query).set(as('admin'));
    expect((await get({ status: 'Resolved' })).body.pagination.total).toBe(1);
    expect((await get({ category: 'Wi-Fi / Internet' })).body.pagination.total).toBe(1);
    expect((await get({ priority: 'High' })).body.pagination.total).toBe(1);
    expect((await get({ search: 'alice' })).body.pagination.total).toBe(1);
    expect((await get({ search: '(dead)' })).body.pagination.total).toBe(1);
    const page2 = await get({ page: 2, limit: 1 });
    expect(page2.body.data).toHaveLength(1);
    expect(page2.body.pagination.pages).toBe(2);
  });

  test('handles invalid requests', async () => {
    expect((await request(app).get('/api/complaints/123').set(as('admin'))).status).toBe(400);
    expect((await request(app).get('/api/complaints/507f1f77bcf86cd799439011').set(as('admin'))).status).toBe(404);
    expect((await request(app).get('/api/admin/complaints?page=0').set(as('admin'))).status).toBe(400);
    expect((await request(app).get('/api/admin/complaints?status=Done').set(as('admin'))).status).toBe(400);
    expect((await request(app).post('/api/complaints').set(as('alice')).send({})).status).toBe(400);
    expect((await request(app).post('/api/auth/login').set('Content-Type', 'application/json').send('{bad')).status).toBe(400);
    expect((await request(app).get('/api/nothing')).status).toBe(404);
  });

  test('admin can delete a complaint', async () => {
    expect((await request(app).delete(`/api/admin/staff/${ids.staff}`).set(as('admin'))).status).toBe(409);
    expect((await request(app).delete(`/api/complaints/${ids.complaint}`).set(as('admin'))).status).toBe(200);
    expect((await request(app).delete(`/api/admin/staff/${ids.staff}`).set(as('admin'))).status).toBe(200);
  });
});
