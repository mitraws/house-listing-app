import { onUnmounted, ref } from "vue";
import { useHouseStore } from "@/stores/houseStore";

export function useDeleteHouse(router, onSuccessCallback) {
  const isModalVisible = ref(false);
  const houseToDeleteId = ref(null);
  const deleteError = ref(null);
  const isComponentMounted = ref(true);
  const houseStore = useHouseStore();

  onUnmounted(() => {
    isComponentMounted.value = false;
  });

  const handleDeleteClick = (id) => {
    houseToDeleteId.value = id;
    isModalVisible.value = true;
    deleteError.value = null; // Clear previous errors
  };

  const handleConfirmDelete = async () => {
    isModalVisible.value = false;
    if (houseToDeleteId.value) {
      try {
        await houseStore.deleteHouse(houseToDeleteId.value);
        if (onSuccessCallback) {
          onSuccessCallback();
        } else if (isComponentMounted.value) {
          router.push("/"); // Default redirect if no callback
        }
        houseToDeleteId.value = null;
      } catch (err) {
        console.error("Error deleting house:", err);
        deleteError.value =
          houseStore.error || "Failed to delete house. Please try again.";
      }
    }
  };

  const handleCancelDelete = () => {
    isModalVisible.value = false;
    houseToDeleteId.value = null;
  };

  return {
    isModalVisible,
    houseToDeleteId,
    deleteError,
    handleDeleteClick,
    handleConfirmDelete,
    handleCancelDelete,
  };
}
