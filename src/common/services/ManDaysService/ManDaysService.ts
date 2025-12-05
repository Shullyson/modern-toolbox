import { SPFI } from "@pnp/sp";
import { IManDaysService } from "./IManDaysService";
import { REL_XML_LIBRARY } from "../../constants";
import { ListTitles, ProjectSteps } from "../../enums";
import { SetStateAction, Dispatch } from "react";

export class ManDaysService implements IManDaysService {
  private sp: SPFI;
  private updateDelay = 7 * 24 * 60 * 60 * 1000;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchManDays(
    setTotal?: { (value: SetStateAction<number>): void; (arg0: number): void },
    setProgress?: Dispatch<SetStateAction<number>>
  ): Promise<void> {
    try {
      const manDays = {};
      if (!(await this.needsUpdate())) {
        return;
      }

      const now = new Date();
      const dayOfWeek = now.getDay();
      const diffToMonday = (dayOfWeek + 6) % 7; // Calculate difference to Monday
      const monday = new Date(now);
      monday.setDate(now.getDate() - diffToMonday);
      monday.setHours(10, 0, 0, 0);

      this.sp.web.lists
        .getByTitle(ListTitles.WeeklyLog)
        .items.getById(1)
        .update({
          LastRun: monday,
        })
        .catch((error) => {
          console.error("Failed to update last run", error);
        });

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const [_, itemsData] = await Promise.all([
        this.loadFileData(manDays),
        this.getProjectsData(),
      ]);
      if (setTotal) setTotal(itemsData.length);
      await this.updateManDays(manDays, itemsData, setProgress);
    } catch (error) {
      console.error(error);
      throw new Error("Failed to reading xml file");
    }
  }

  private async needsUpdate(): Promise<boolean> {
    const lastUpdate = await this.sp.web.lists
      .getByTitle(ListTitles.WeeklyLog)
      .items.getById(1)
      .select("LastRun")();
    return (
      new Date().getTime() - new Date(lastUpdate.LastRun).getTime() >
      this.updateDelay
    );
  }

  private async getProjectsData(): Promise<
    { WBScode: string; ConsumedManDays: string; Id: number }[]
  > {
    return this.sp.web.lists
      .getByTitle(ListTitles.Projects)
      .items.filter(
        `ProjectStepId ge ${ProjectSteps.SentToCustomer} and ProjectStepId lt ${ProjectSteps.Closed}`
      )
      .select("Id", "WBScode", "ConsumedManDays")();
  }

  private async loadFileData(manDays: {
    [key: string]: number;
  }): Promise<void> {
    const files = await this.sp.web
      .getFolderByServerRelativePath(REL_XML_LIBRARY)
      .files();
    const filePromises = files
      .filter(
        (file) =>
          file.Name.includes(String(new Date().getFullYear())) ||
          file.Name.includes(String(new Date().getFullYear() - 1)) ||
          file.Name.includes(String(new Date().getFullYear() - 2))
      )
      .map(async (file) => {
        const fileContent = await this.sp.web
          .getFolderByServerRelativePath(REL_XML_LIBRARY)
          .files.getByUrl(file.Name)
          .getText();
        await this.setManDays(manDays, fileContent);
      });
    await Promise.all(filePromises);
  }

  private async setManDays(
    manDays: { [key: string]: number },
    fileContent: string
  ): Promise<void> {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(fileContent, "text/xml");
    const rows = xmlDoc.getElementsByTagName("ZZBC_TIMESHEET");
    const regex = /^G[SMIBVCNEZY][PT][0-9]*$/;
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (row.getElementsByTagName("TYPE")[0].textContent?.startsWith("Non"))
        continue;
      const tsCode = row
        .getElementsByTagName("TS_CODE")[0]
        .textContent?.replace("RT-", "");
      if (!tsCode || !regex.test(tsCode)) continue;
      const hours = parseFloat(
        row.getElementsByTagName("HOURS")[0].textContent ?? "0"
      );
      if (hours === 0) continue;
      if (!manDays[tsCode]) {
        manDays[tsCode] = 0;
      }
      manDays[tsCode] += hours;
    }
  }

  private async updateManDays(
    manDays: { [key: string]: number },
    items: { WBScode: string; ConsumedManDays: string; Id: number }[],
    setProgress?: Dispatch<SetStateAction<number>>
  ): Promise<void> {
    const list = this.sp.web.lists.getByTitle(ListTitles.Projects);
    const promises = items.map(
      async (item: {
        WBScode: string;
        ConsumedManDays: string;
        Id: number;
      }) => {
        if (manDays[item.WBScode]) {
          const ConsumedManDays = (manDays[item.WBScode] / 8).toFixed(2);
          if (item.ConsumedManDays === ConsumedManDays) {
            if (setProgress) setProgress((prev) => prev + 1);
            return;
          }
          await list.items.getById(item.Id).update({
            ConsumedManDays: ConsumedManDays,
          });
          if (setProgress) setProgress((prev) => prev + 1);
        }
      }
    );
    await Promise.all(promises);
  }
}
