const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export const getHouses = async () => {
  const response = await fetch(API_URL, {
    headers: { "X-Api-Key": API_KEY },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return response.json();
};

export const getHouseById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: { "X-Api-Key": API_KEY },
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data[0] || null;
};
