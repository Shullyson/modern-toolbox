import { useEffect, useState } from "react";

import { ReferencedApplication } from "../types/ReferencedApplication";
import useToast from "./useToast";
import useServices from "./useServices";

const useReferencedApplications = (): IUseReferencedApplications => {
  const { showToast } = useToast();
  const { referencedApplicationsService } = useServices();

  const [referencedApplications, setReferencedApplications] = useState<
    ReferencedApplication[]
  >([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getReferencedApplications = async (): Promise<void> => {
    try {
      setLoading(true);
      setReferencedApplications(
        await referencedApplicationsService.getReferencedApplications()
      );
    } catch (error) {
      showToast("Error fetching Referenced Application", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReferencedApplications().catch((error) => console.error(error));
  }, []);

  return { referencedApplications, loading, getReferencedApplications };
};

export interface IUseReferencedApplications {
  referencedApplications: ReferencedApplication[];
  loading: boolean;
  getReferencedApplications: () => Promise<void>;
}

export default useReferencedApplications;
