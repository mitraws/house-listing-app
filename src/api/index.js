const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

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
 * Generic helper function for making API requests.
 */
const request = async (
  endpoint,
  method = "GET",
  body = null,
  contentType = "application/json",
) => {
  const headers = {
    "X-Api-Key": API_KEY,
  };

  const options = {
    method,
    headers,
  };

  if (body) {
    if (contentType === "application/json") {
      headers["Content-Type"] = contentType;
      options.body = JSON.stringify(body);
    } else {
      // For FormData, browser sets Content-Type automatically
      options.body = body;
    }
  }

  const response = await fetch(`${API_URL}${endpoint}`, options);
  return handleApiResponse(response);
};

/**
 * Fetches all houses from the API.
 */
export const getHouses = async () => {
  const response = await request("", "GET");
  return response.json();
};

/**
 * Fetches a single house by its ID.
 */
export const getHouseById = async (id) => {
  const response = await request(`/${id}`, "GET");
  const data = await response.json();
  return data[0] || null;
};

/**
 * Creates a new house listing.
 */
export const createHouse = async (houseData) => {
  const response = await request("", "POST", houseData, "application/json");
  return response.json();
};

/**
 * Uploads an image for a specific house.
 */
export const uploadImage = async (houseId, imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const response = await request(`/${houseId}/upload`, "POST", formData, null);
  if (response.status === 204) {
    return;
  }
  return response.json();
};

/**
 * Updates an existing house listing.
 */
export const updateHouse = async (houseId, houseData) => {
  const response = await request(
    `/${houseId}`,
    "POST",
    houseData,
    "application/json",
  );
  if (response.status === 204) {
    return;
  }
  return response.json();
};

/**
 * Deletes a house listing.
 */
export const deleteHouse = async (houseId) => {
  const response = await request(`/${houseId}`, "DELETE");
  return response;
};
