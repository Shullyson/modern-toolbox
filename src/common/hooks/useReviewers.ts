import { useEffect, useState } from "react";

import useToast from "./useToast";
import { User } from "../types/User";
import useServices from "./useServices";

const useReviewers = (): IUseReviewers => {
  const { showToast } = useToast();
  const { reviewerService } = useServices();

  const [reviewers, setReviewers] = useState<User[]>([]);
  const [manager, setManager] = useState<User>({} as User);
  const [loading, setLoading] = useState<boolean>(true);

  const getReviewers = async (): Promise<void> => {
    try {
      setLoading(true);
      const managers = await reviewerService.fetchManagers();
      if (managers.length > 0) {
        setManager(managers[0]);
      } else {
        throw new Error("No managers found");
      }
      setReviewers(await reviewerService.fetchReviewers());
    } catch (error) {
      showToast("Error fetching managers", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReviewers().catch((error) => console.error(error));
  }, []);

  return { manager, reviewers, loading };
};

export interface IUseReviewers {
  manager: User;
  reviewers: User[];
  loading: boolean;
}

export default useReviewers;
