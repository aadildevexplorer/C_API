import api from "../api/axios";

// CREATE USER
export const createUser = async (userData) => {
  const { data } = await api.post("/create", userData);
  return data;
};

// GET ALL USERS
export const getUsers = async () => {
  const { data } = await api.get("/users");
  return data;
};

// GET SINGLE USER
export const getSingleUser = async (id) => {
  const { data } = await api.get(`/user/${id}`);
  return data;
};

// UPDATE USER
export const updateUser = async (id, userData) => {
  const { data } = await api.put(`/update/${id}`, userData);
  return data;
};

// DELETE USER
export const deleteUser = async (id) => {
  const { data } = await api.delete(`/delete/${id}`);
  return data;
};
