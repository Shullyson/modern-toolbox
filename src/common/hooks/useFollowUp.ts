import { useEffect, useState } from "react";
import { Project } from "../types/Project";
import useServices from "./useServices";

const useFollowUp = (filter: string): IUseFollowUp => {
  const { projectService } = useServices();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);

  const getProjects = async (): Promise<void> => {
    setLoading(true);
    try {
      const list = await projectService.fetchProjects(filter, page);
      setProjects(list);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const nextPage = (): void => {
    setPage(page + 1);
  };

  const prevPage = (): void => {
    setPage(page - 1);
  };

  useEffect(() => {
    setLoading(true);
    if (page === 0)
      getProjects().catch((error) => console.error(error));
    setPage(0);
  }, [filter]);

  useEffect(() => {
    getProjects().catch((error) => console.error(error));
  }, [page]);

  return {
    projects,
    loading,
    nextPage,
    prevPage,
    page,
  };
};

export interface IUseFollowUp {
  nextPage: () => void;
  prevPage: () => void;
  projects: Project[];
  loading: boolean;
  page: number;
}

export default useFollowUp;
