import { WebPartContext } from "@microsoft/sp-webpart-base";
import { ReactNode } from "react";

export interface IWebPartWrapper {
  context: WebPartContext;
  title: string;
  children?: ReactNode;
}

export interface IUserConsumerComponent {
  title: string;
  children?: ReactNode;
}