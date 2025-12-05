import { SPFI } from "@pnp/sp";
import { ICodeCounterService } from "./ICodeCounterService";
import { ListTitles, ProjectTypes } from "../../enums";
import { CreateProjectRequest } from "../../types/CreateProjectRequest";

class CodeCounterService implements ICodeCounterService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async getCodePrefix(
    createProjectRequest: CreateProjectRequest
  ): Promise<string> {
    try {
      if (
        !createProjectRequest.ProjectDepartment ||
        !createProjectRequest.referencedApplication?.Id
      )
        throw new Error("Department is required");
      let codeLetter = (
        await this.sp.web.lists
          .getByTitle(ListTitles.ReferencedApplication)
          .items.getById(createProjectRequest.referencedApplication?.Id)
          .select("codeLetter")()
      ).codeLetter;

      if (codeLetter === "?")
        codeLetter = (
          await this.sp.web.lists
            .getByTitle(ListTitles.Departments)
            .items.getById(createProjectRequest.ProjectDepartment?.Id)
            .select("codeLetter")()
        ).codeLetter;

      if (createProjectRequest.ProjectType === ProjectTypes.SmallProject)
        return `G${codeLetter}T`;
      else return `G${codeLetter}P`;
    } catch (error) {
      console.error("Error getting code prefix", error);
      throw new Error("Failed to get code prefix");
    }
  }

  async incrementCounterByPrefix(prefix: string): Promise<string> {
    try {
      const item = await this.sp.web.lists
        .getByTitle(ListTitles.CodeCounters)
        .items.filter(`Title eq '${prefix}'`)();
      if (item.length > 0) {
        const counter = (item[0].Counter + 1) % 1000;
        await this.sp.web.lists
          .getByTitle(ListTitles.CodeCounters)
          .items.getById(item[0].Id)
          .update({
            Counter: counter,
          });
        return counter.toString().padStart(3, "0");
      } else {
        await this.sp.web.lists.getByTitle(ListTitles.CodeCounters).items.add({
          Title: prefix,
          Counter: 0,
        });
        return "000";
      }
    } catch (error) {
      console.error("Error incrementing counter", error);
      throw new Error("Failed to increment counter");
    }
  }
}

export default CodeCounterService;
