const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const API_HEADERS = { "X-Api-Key": API_KEY };

/**
 * Handles API responses, throwing an error if the response is not OK.
 */
const handleApiResponse = (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response;
};

/**
 * Fetches all houses from the API.
 */
export const getHouses = async () => {
  const response = await fetch(API_URL, {
    headers: API_HEADERS,
  });
  return handleApiResponse(response).json();
};

/**
 * Fetches a single house by its ID.
 */
export const getHouseById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: API_HEADERS,
  });
  const data = await handleApiResponse(response).json();
  return data[0] || null;
};

/**
 * Creates a new house listing.
 */
export const createHouse = async (houseData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "X-Api-Key": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(houseData),
  });
  return handleApiResponse(response).json();
};

/**
 * Uploads an image for a specific house.
 */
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
    return;
  }
  return apiResponse.json();
};

/**
 * Updates an existing house listing.
 */
export const updateHouse = async (houseId, houseData) => {
  const response = await fetch(`${API_URL}/${houseId}`, {
    method: "POST",
    headers: {
      "X-Api-Key": API_KEY,
    },
    body: houseData,
  });
  const apiResponse = handleApiResponse(response);
  if (apiResponse.status === 204) {
    return;
  }
  return apiResponse.json();
};

/**
 * Deletes a house listing.
 */
export const deleteHouse = async (houseId) => {
  const response = await fetch(`${API_URL}/${houseId}`, {
    method: "DELETE",
    headers: API_HEADERS,
  });
  return handleApiResponse(response);
};
