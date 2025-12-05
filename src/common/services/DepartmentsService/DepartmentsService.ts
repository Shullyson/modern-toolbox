import { SPFI } from "@pnp/sp";
import { ListTitles } from "../../enums";
import { IDepartmentsService } from "./IDepartmentsService";
import { Department } from "../../types/Department";

class DepartmentsService implements IDepartmentsService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchDepartments(): Promise<Department[]> {
    try {
      return await this.sp.web.lists
        .getByTitle(ListTitles.Departments)
        .items.orderBy("Title")();
    } catch (error) {
      console.error(error);
      throw new Error("Error fetching departments");
    }
  }
}

export default DepartmentsService;
