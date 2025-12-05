import { SPFI } from "@pnp/sp";
import { User } from "../../types/User";
import { ListTitles } from "../../enums";
import { IReviewerService } from "./IReviewerService";

class ReviewerService implements IReviewerService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async fetchReviewers(): Promise<User[]> {
    try {
      return (
        await this.sp.web.lists
          .getByTitle(ListTitles.Reviewers)
          .items.select(
            "GTRS_x0020_User/Id",
            "GTRS_x0020_User/Title",
            "GTRS_x0020_User/Name"
          )
          .filter("Title eq 'Reviewer'")
          .expand("GTRS_x0020_User")()
      ).map((item) => {
        return {
          Id: item.GTRS_x0020_User.Id,
          Name: item.GTRS_x0020_User.Name,
          Title: item.GTRS_x0020_User.Title,
        } as User;
      });
    } catch (error) {
      console.error(error);
      throw new Error("Error fetching managers");
    }
  }

  async fetchManagers(): Promise<User[]> {
    try {
      return (
        await this.sp.web.lists
          .getByTitle(ListTitles.Reviewers)
          .items.select(
            "GTRS_x0020_User/Id",
            "GTRS_x0020_User/Title",
            "GTRS_x0020_User/Name"
          )
          .filter("Title eq 'Manager'")
          .expand("GTRS_x0020_User")()
      ).map((item) => {
        return {
          Id: item.GTRS_x0020_User.Id,
          Name: item.GTRS_x0020_User.Name,
          Title: item.GTRS_x0020_User.Title,
        } as User;
      });
    } catch (error) {
      console.error(error);
      throw new Error("Error fetching managers");
    }
  }
}

export default ReviewerService;
