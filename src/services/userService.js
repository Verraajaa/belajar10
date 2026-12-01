import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

export const getUsers = () => {
    return axios.get(`${API_URL}/users`);
};

export const addUser = (userData) => {
    return axios.post(`${API_URL}/users`, userData);
};

export const deleteUser = (id) =>{
    return axios.delete(`${API_URL}/users/${id}`);
};

export const updateUser = (id, userData) => {
    return axios.patch(`${API_URL}/users/${id}`, userData);
};