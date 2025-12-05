import { SPFI } from "@pnp/sp";
import { ISecretariatService } from "./ISecretariatService";
import { ListTitles } from "../../enums";

class SecretariatService implements ISecretariatService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchSecretariat(): Promise<number[]> {
    const items = await this.sp.web.lists
      .getByTitle(ListTitles.Secretariat)
      .items();
    return items?.map((item) => item.GTRS_x0020_UserId);
  }
}

export default SecretariatService;
