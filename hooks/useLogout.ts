import { LOCALSTORAGE_KEY } from "@/config/constant/localstorage";
import { removeData } from "@/hooks/useLocalStorage";

export const useLogout = () => {
  const handleLogout = () => {
    removeData(LOCALSTORAGE_KEY.TOKEN);
    removeData(LOCALSTORAGE_KEY.USER);
    window.location.href = "/";
  };

  return { handleLogout };
};
