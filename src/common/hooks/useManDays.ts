import { useState } from "react";
import useServices from "./useServices";
import useToast from "./useToast";

const useManDays = (): IUseManDays => {
  const { showToast } = useToast();
  const { manDaysService } = useServices();
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);

  const getManDays = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await manDaysService.fetchManDays(setTotal, setProgress);
      showToast("Consumed man days successfully updated", "success");
    } catch (error) {
      showToast(error.message, "error");
      console.error(error);
    } finally {
      setIsLoading(false);
      setTotal(0);
      setProgress(0);
    }
  };

  return { progress, total, isLoading, getManDays };
};

interface IUseManDays {
  progress: number;
  total: number;
  isLoading: boolean;
  getManDays: () => Promise<void>;
}

export default useManDays;
