import { SPFI } from "@pnp/sp";
import { ListTitles } from "../../enums";
import { ReferencedApplication } from "../../types/ReferencedApplication";
import { IReferencedApplicationsService } from "./IReferencedApplicationsService";

export class ReferencedApplicationsService
  implements IReferencedApplicationsService
{
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async getReferencedApplications(): Promise<ReferencedApplication[]> {
    try {
      return (await this.sp.web.lists
        .getByTitle(ListTitles.ReferencedApplication)
        .items.orderBy("Title")()) as ReferencedApplication[];
    } catch (error) {
      console.error("Error fetching Referenced Applications", error);
      throw new Error("Failed to fetch Referenced Applications");
    }
  }
}
