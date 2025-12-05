import {  } from "../../types/Department";
import { User } from "../../types/User";

export interface IReviewerService {
  fetchReviewers(): Promise<User[]>;
  fetchManagers(): Promise<User[]>;
}
