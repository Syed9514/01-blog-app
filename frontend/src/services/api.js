import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000' });

API.interceptors.request.use((req) => {
  if (localStorage.getItem('token')) {
    req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
  }
  return req;
});

// Auth
export const login = (formData) => API.post('/users/login', formData);
export const register = (formData) => API.post('/users/register', formData);

// Posts
export const fetchPosts = () => API.get('/posts');
export const createPost = (newPost) => API.post('/posts/add', newPost);
export const updatePost = (id, updatedPost) => API.post(`/posts/update/${id}`, updatedPost);
export const deletePost = (id) => API.delete(`/posts/${id}`);

export default API;
