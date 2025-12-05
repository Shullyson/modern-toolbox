import { SPFI } from "@pnp/sp";
import { IUsersService } from "./IUsersService";
import { User } from "../../types/User";
import "@pnp/sp/site-users/web";
import "@pnp/sp/webs";

class UsersService implements IUsersService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async getUsers(): Promise<User[]> {
    const items = await this.sp.web.siteUsers();
    return items;
  }
}

export default UsersService;
