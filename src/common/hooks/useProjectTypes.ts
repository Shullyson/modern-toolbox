import { useEffect, useState } from "react";
import "@pnp/sp/fields";

import useToast from "./useToast";
import useServices from "./useServices";

const useProjectTypes = (): IUseProjectTypes => {
  const { showToast } = useToast();
  const { projectTypesService } = useServices();

  const [items, setItems] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getProjectTypes = async (): Promise<void> => {
    try {
      setLoading(true);
      setItems(await projectTypesService.fetchProjectTypes());
    } catch (error) {
      showToast("Error fetching Project Types", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProjectTypes().catch((error) => console.error(error));
  }, []);

  return { items, loading, getProjectTypes };
};

export interface IUseProjectTypes {
  items: string[];
  loading: boolean;
  getProjectTypes: () => Promise<void>;
}

export default useProjectTypes;
