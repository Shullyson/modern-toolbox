import { SPFI } from "@pnp/sp";
import { ListTitles } from "../../enums";
import { IProjectTypesService } from "./IProjectTypesService";

class ProjectTypesService implements IProjectTypesService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchProjectTypes(): Promise<string[]> {
    try {
      return (
        (
          await this.sp.web.lists
            .getByTitle(ListTitles.Projects)
            .fields.getByTitle("ProjectType")()
        ).Choices || []
      );
    } catch (error) {
      console.error("Error fetching Project Types", error);
      throw new Error("Failed fetching Project Types");
    }
  }
}

export default ProjectTypesService;
