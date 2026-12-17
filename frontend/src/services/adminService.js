import api from './api';

const data = (res) => res.data.data;
const body = (res) => res.data;

export const getDashboard = () => api.get('/admin/dashboard').then(data);
export const getComplaints = (params) => api.get('/admin/complaints', { params }).then(body);
export const getUsers = (params) => api.get('/admin/users', { params }).then(body);
export const createStaff = (form) => api.post('/admin/staff', form).then(data);
export const deleteStaff = (id) => api.delete(`/admin/staff/${id}`).then(body);
