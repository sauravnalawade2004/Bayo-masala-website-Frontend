import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/app';

const API = axios.create({
  baseURL,
});

// Add a request interceptor to include token in headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Enquiry APIs
export const createEnquiry = async (data) => {
  try {
    const response = await API.post('/enquiry/create', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getEnquiries = async () => {
  try {
    const response = await API.get('/enquiry/get');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateEnquiry = async (id, data) => {
  try {
    const response = await API.put(`/enquiry/update/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Contact Us
export const createContact = async (data) => {
  try {
    const response = await API.post('/contactus/create', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// B2B Enquiry - reuse enquiry endpoint
export const createB2bEnquiry = async (data) => {
  try {
    const response = await API.post('/enquiry/create', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default API;