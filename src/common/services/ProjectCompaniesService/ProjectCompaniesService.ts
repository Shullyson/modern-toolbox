import { IProjectCompaniesServices } from "./IProjectCompaniesService";
import { COMPANIES_TERM_STORE_ID } from "../../constants";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/taxonomy";
import { ITermInfo } from "@pnp/sp/taxonomy";

class projectCompaniesService implements IProjectCompaniesServices {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchProjectCompanies(): Promise<ITermInfo[]> {
    try {
      return await this.sp.termStore.sets
        .getById(COMPANIES_TERM_STORE_ID)
        .terms();
    } catch (error) {
      console.error("Error fetching Project Companies", error);
      throw new Error("Failed fetching label");
    }
  }

  async getTermLabelsById(id: string): Promise<string[]> {
    try {
      return (
        await this.sp.termStore.sets
          .getById(COMPANIES_TERM_STORE_ID)
          .terms.getById(id)()
      ).labels?.map((label) => label.name);
    } catch (error) {
      console.error("Error fetching label", error);
      throw new Error("Failed fetching label");
    }
  }
}

export default projectCompaniesService;
