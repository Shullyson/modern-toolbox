import { useEffect, useState } from "react";

import useToast from "./useToast";
import useServices from "./useServices";

const useSecretariat = (): IUseSecretariat => {
  const { showToast } = useToast();
  const { secretariatService } = useServices();

  const [secretariatIds, setSecretariatIds] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getSecretariat = async (): Promise<void> => {
    try {
      setLoading(true);
      setSecretariatIds(await secretariatService.fetchSecretariat());
    } catch (error) {
      showToast("Error fetching secretariat members", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSecretariat().catch((error) => console.error(error));
  }, []);

  return { secretariatIds, loading, getSecretariat };
};

export interface IUseSecretariat {
  secretariatIds: number[];
  loading: boolean;
  getSecretariat: () => Promise<void>;
}

export default useSecretariat;
