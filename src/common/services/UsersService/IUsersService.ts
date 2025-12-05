import { User } from "../../types/User";

export interface IUsersService {
  getUsers(): Promise<User[]>;
}
