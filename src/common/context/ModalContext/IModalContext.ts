import { ReactNode } from "react";

export interface IModalContext {
  showModal: (children: ReactNode) => void;
  hideModal: () => void;
}

export interface IModalContextProvider {
  children?: ReactNode;
}
