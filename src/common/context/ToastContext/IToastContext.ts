import { ToastIntent } from "@fluentui/react-components";
import { ReactNode } from "react";

export interface IToastContext {
  showToast: (message: string, type: ToastIntent) => void;
}

export interface IToastContextProvider {
  children?: ReactNode
}