import api from './api';

const data = (res) => res.data.data;
const body = (res) => res.data; // lists also need the pagination details

export const createComplaint = (form) => api.post('/complaints', form).then(data);
export const getMyComplaints = (params) => api.get('/complaints/my', { params }).then(body);
export const getComplaint = (id) => api.get(`/complaints/${id}`).then(data);
export const assignComplaint = (id, staffId) => api.patch(`/complaints/${id}/assign`, { staffId }).then(data);
export const updateStatus = (id, form) => api.patch(`/complaints/${id}/status`, form).then(data);
export const updateStaffStatus = (id, form) => api.patch(`/staff/complaints/${id}/status`, form).then(data);
export const deleteComplaint = (id) => api.delete(`/complaints/${id}`).then(body);
export const getComments = (id) => api.get(`/complaints/${id}/comments`).then(data);
export const addComment = (id, message) => api.post(`/complaints/${id}/comments`, { message }).then(data);

export const getStaffDashboard = () => api.get('/staff/dashboard').then(data);
export const getAssignedComplaints = (params) => api.get('/staff/assigned-complaints', { params }).then(body);
