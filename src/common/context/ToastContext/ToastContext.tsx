import { createContext } from "react";
import * as React from "react";

import { IToastContext, IToastContextProvider } from "./IToastContext";
import {
  Toast,
  Toaster,
  ToastIntent,
  ToastTitle,
  useId,
  useToastController,
} from "@fluentui/react-components";

const ToastContext = createContext<IToastContext | undefined>(undefined);

const ToastProvider: React.FC<IToastContextProvider> = ({
  children,
}) => {
  const toasterId = useId("toaster");
  const { dispatchToast } = useToastController(toasterId);
  const showToast = (message: string, type: ToastIntent): void => {
    dispatchToast(
      <Toast>
        <ToastTitle>{message}</ToastTitle>
      </Toast>,
      { intent: type }
    );
  };

  return (
    <>
      <Toaster toasterId={toasterId} />
      <ToastContext.Provider value={{ showToast }}>
        {children}
      </ToastContext.Provider>
    </>
  );
};

export { ToastContext, ToastProvider };
