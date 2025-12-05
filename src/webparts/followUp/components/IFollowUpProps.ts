import { WebPartContext } from "@microsoft/sp-webpart-base";
import { IFollowUpWebPartProps } from "../FollowUpWebPart";

export interface IFollowUpProps {
  context: WebPartContext;
  props: IFollowUpWebPartProps;
}
