export function createHouseFormData(data) {
  const formData = new FormData();
  for (const key in data) {
    if (key === "hasGarage") {
      formData.append(key, String(data[key]));
    } else if (key !== "image" && data[key] !== null) {
      formData.append(key, data[key]);
    }
  }
  return formData;
}
