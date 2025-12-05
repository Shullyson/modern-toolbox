import { WebPartContext } from "@microsoft/sp-webpart-base";
import { ReactNode } from "react";
import { User } from "../../types/User";

export interface IUserContext {
  webPartContext: WebPartContext,
  user: User | undefined,
}

export interface IUserContextProvider {
  context: WebPartContext,
  children?: ReactNode,
}