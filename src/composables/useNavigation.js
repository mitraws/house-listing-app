import { useRouter } from "vue-router";

export function useNavigation() {
  const router = useRouter();

  const BackToOverview = () => {
    router.push("/");
  };

  return { BackToOverview };
}
