import { SPFI } from "@pnp/sp";
import { IProfilePictureService } from "./IProfilePictureService";
import "@pnp/sp/profiles";

export class ProfilePictureService implements IProfilePictureService {
  private sp: SPFI;
  private cache: Map<string, string> = new Map();

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchProfilePictureByName(name: string): Promise<string> {
    return await navigator.locks.request("profile-picture-lock", async () => {
      try {
        if (this.cache.has(name)) {
          return this.cache.get(name) as string;
        }
        const profilePicture = await this.sp.profiles.getUserProfilePropertyFor(
          name,
          "PictureUrl"
        );
        this.cache.set(name, profilePicture || "");
        return profilePicture || "";
      } catch (error) {
        console.error("Error fetching profile pictures", error);
        throw new Error("Failed to fetch profile picture");
      }
    });
  }
}
