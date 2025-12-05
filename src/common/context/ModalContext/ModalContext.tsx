import { createContext, useState, useCallback, ReactNode } from "react";
import * as React from "react";
import { IModalContext, IModalContextProvider } from "./IModalContext";
import { Dialog, DialogSurface } from "@fluentui/react-components";
import styles from "./ModalContext.module.scss";

const ModalContext = createContext<IModalContext | undefined>(undefined);

const ModalProvider: React.FC<IModalContextProvider> = React.memo(
  ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [dialogContent, setDialogContent] = useState<ReactNode>(null);

    const showModal = useCallback((content: ReactNode) => {
      setDialogContent(content);
      setIsOpen(true);
    }, []);

    const hideModal = useCallback(() => {
      setIsOpen(false);
      setTimeout(() => {
        setDialogContent(null);
      }, 200);
    }, []);

    const contextValue = React.useMemo(
      () => ({ showModal, hideModal }),
      [showModal, hideModal]
    );

    return (
      <>
        <ModalContext.Provider value={contextValue}>
          <Dialog modalType="modal" open={isOpen}>
            <DialogSurface className={styles.modalOut}>
              {dialogContent}
            </DialogSurface>
          </Dialog>
          {children}
        </ModalContext.Provider>
      </>
    );
  }
);

export { ModalContext, ModalProvider };
