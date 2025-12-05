import { useEffect, useState } from "react";

import useToast from "./useToast";
import { User } from "../types/User";
import useServices from "./useServices";

const useUsers = (): IUseUser => {
  const { showToast } = useToast();
  const { usersService } = useServices();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getUsers = async (): Promise<void> => {
    try {
      setLoading(true);
      setUsers(await usersService.getUsers());
    } catch (error) {
      console.error(error);
      showToast("Error fetching users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers().catch((error) => console.error(error));
  }, []);

  return { users, loading, getUsers };
};

export interface IUseUser {
  users: User[];
  loading: boolean;
  getUsers: () => void;
}

export default useUsers;
