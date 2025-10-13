export function createHouseFormData(data) {
  const houseData = {};
  for (const key in data) {
    if (key === "hasGarage") {
      houseData[key] = Boolean(data[key]);
    } else if (
      ["price", "size", "bedrooms", "bathrooms", "constructionYear"].includes(
        key,
      )
    ) {
      const numValue = Number(data[key]);
      houseData[key] =
        !isNaN(numValue) && data[key] !== null && data[key] !== ""
          ? numValue
          : null;
    } else if (key !== "image" && data[key] !== null && data[key] !== "") {
      houseData[key] = data[key];
    }
  }
  return houseData;
}
