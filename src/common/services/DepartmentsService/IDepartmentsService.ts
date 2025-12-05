import { Department } from "../../types/Department";

export interface IDepartmentsService {
  fetchDepartments(): Promise<Department[]>;
}
