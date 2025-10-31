import { onUnmounted, ref } from "vue";
import { useHouseStore } from "@/stores/houseStore";

/**
 * Composable for handling house deletion, including confirmation modal and API call.
 * @param {object} router - Vue Router instance.
 * @param {Function} onSuccessCallback - Callback function to execute after successful deletion.
 */
export function useDeleteHouse(router, onSuccessCallback) {
  const isModalVisible = ref(false);
  const houseToDeleteId = ref(null);
  const deleteError = ref(null);
  const isComponentMounted = ref(true);
  const houseStore = useHouseStore();

  onUnmounted(() => {
    isComponentMounted.value = false;
  });

  /**
   * Initiates the delete process by showing the confirmation modal.
   * @param {string} id - The ID of the house to be deleted.
   */
  const handleDeleteClick = (id) => {
    houseToDeleteId.value = id;
    isModalVisible.value = true;
    deleteError.value = null; // Clear previous errors
  };

  /**
   * Handles the confirmation of deletion, calls the API, and redirects on success.
   */
  const handleConfirmDelete = async () => {
    isModalVisible.value = false;
    if (houseToDeleteId.value) {
      try {
        await houseStore.deleteHouse(houseToDeleteId.value);
        if (onSuccessCallback) {
          onSuccessCallback();
        } else if (isComponentMounted.value) {
          router.push({ name: 'houses' }); // Default redirect if no callback
        }
        houseToDeleteId.value = null;
      } catch (err) {
        console.error("Error deleting house:", err);
        deleteError.value =
          houseStore.error || "Failed to delete house. Please try again.";
      }
    }
  };

  /**
   * Cancels the delete operation and hides the confirmation modal.
   */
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
