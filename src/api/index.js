const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const API_HEADERS = { "X-Api-Key": API_KEY };

const handleApiResponse = (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response;
};

export const getHouses = async () => {
  const response = await fetch(API_URL, {
    headers: API_HEADERS,
  });
  return handleApiResponse(response).json();
};

export const getHouseById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: API_HEADERS,
  });
  const data = await handleApiResponse(response).json();
  return data[0] || null;
};

export const createHouse = async (houseData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "X-Api-Key": API_KEY,
    },
    body: houseData,
  });
  return handleApiResponse(response).json();
};

export const uploadImage = async (houseId, imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const response = await fetch(`${API_URL}/${houseId}/upload`, {
    method: "POST",
    headers: {
      "X-Api-Key": API_KEY,
    },
    body: formData,
  });
  const apiResponse = handleApiResponse(response);
  if (apiResponse.status === 204) {
    return; // No content to parse
  }
  return apiResponse.json();
};

export const updateHouse = async (houseId, houseData) => {
  const response = await fetch(`${API_URL}/${houseId}`, {
    method: "POST", // The API expects POST for update, not PUT
    headers: {
      "X-Api-Key": API_KEY,
    },
    body: houseData,
  });
  const apiResponse = handleApiResponse(response);
  if (apiResponse.status === 204) {
    return; // No content to parse
  }
  return apiResponse.json();
};

export const deleteHouse = async (houseId) => {
  const response = await fetch(`${API_URL}/${houseId}`, {
    method: "DELETE",
    headers: API_HEADERS,
  });
  return handleApiResponse(response);
};
