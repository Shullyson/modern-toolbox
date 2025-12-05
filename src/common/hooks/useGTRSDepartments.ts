import { useEffect, useState } from "react";

import { Department } from "../types/Department";
import useToast from "./useToast";
import useServices from "./useServices";

const useGTRSDepartments = (): IUseGTRSDepartments => {
  const { showToast } = useToast();
  const { departmentsService } = useServices();

  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getDepartments = async (): Promise<void> => {
    try {
      setLoading(true);
      setDepartments(await departmentsService.fetchDepartments());
    } catch (error) {
      showToast("Error fetching departments", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDepartments().catch((error) => console.error(error));
  }, []);

  return { departments, loading, getDepartments };
};

export interface IUseGTRSDepartments {
  departments: Department[];
  loading: boolean;
  getDepartments: () => Promise<void>;
}

export default useGTRSDepartments;
