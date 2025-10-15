import { useRouter } from "vue-router";

/**
 * Composable for common navigation actions.
 */
export function useNavigation() {
  const router = useRouter();

  /**
   * Navigates back to the houses overview page.
   */
  const BackToOverview = () => {
    router.push("/");
  };

  return { BackToOverview };
}
