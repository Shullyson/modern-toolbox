import { ITermInfo } from "@pnp/sp/taxonomy";
import useToast from "./useToast";
import { useState } from "react";
import useServices from "./useServices";

const useProjectCompanies = (): IUseProjectCompanies => {
  const { showToast } = useToast();
  const { projectCompaniesService } = useServices();
  const [projectCompanies, setProjectCompanies] = useState<ITermInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getProjectCompanies = async (): Promise<void> => {
    try {
      setIsLoading(true);
      setProjectCompanies(
        await projectCompaniesService.fetchProjectCompanies()
      );
    } catch (error) {
      console.error("Error fetching Project Companies", error);
      showToast("Failed to fetch companies", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const getTermLabelById = async (id: string): Promise<string | undefined> => {
    try {
      const labels = await projectCompaniesService.getTermLabelsById(id);
      if (labels?.length > 0) return labels[0];
    } catch (error) {
      console.error("Error fetching label", error);
      showToast("Failed fetching label", "error");
    }
  };

  const getCustomerCodeById = async (
    id: string
  ): Promise<string | undefined> => {
    try {
      const labels = await projectCompaniesService.getTermLabelsById(id);
      if (labels?.length > 1) return labels[1];
    } catch (error) {
      console.error("Error fetching label", error);
      showToast("Failed fetching label", "error");
    }
  };

  const init = (): void => {
    getProjectCompanies().catch((error) => console.error(error));
  };

  return {
    projectCompanies,
    isLoading,
    init,
    getTermLabelById,
    getCustomerCodeById,
  };
};

interface IUseProjectCompanies {
  projectCompanies: ITermInfo[];
  isLoading: boolean;
  init: () => void;
  getTermLabelById: (id: string) => Promise<string | undefined>;
  getCustomerCodeById: (id: string) => Promise<string | undefined>;
}

export default useProjectCompanies;
