import axios from "axios";


const API_BASE = `${import.meta.env.VITE_API_URL}/api/favorites`;

export const getFavorites = async (offset = 0, limit = 10, search = "", type = "") => {
  const params: any = { offset, limit };
  if (search) params.search = search;
  if (type) params.type = type;

  const { data } = await axios.get(API_BASE, { params });
  return data;
};

export const createFavorite = async (favorite: any) => {
  const { data } = await axios.post(API_BASE, favorite);
  return data;
};

export const updateFavorite = async (id: number, favorite: any) => {
  const { data } = await axios.put(`${API_BASE}/${id}`, favorite);
  return data;
};

export const deleteFavorite = async (id: number) => {
  await axios.delete(`${API_BASE}/${id}`);
};
