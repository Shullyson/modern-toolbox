import {
  FluentProvider,
  IdPrefixProvider,
  webLightTheme,
} from "@fluentui/react-components";
import * as React from "react";
import { UserProvider } from "../../context/UserContext/UserContext";
import useStyles from "../../styles/useStyles";
import { IWebPartWrapper } from "./IWebPartWrapper";
import { ServicesProvider } from "../../context/ServicesContext/ServicesContext";
import { ToastProvider } from "../../context/ToastContext/ToastContext";
import { ModalProvider } from "../../context/ModalContext/ModalContext";
import styles from "./WebPartWrapper.module.scss";

const WebPartWrapper: React.FC<IWebPartWrapper> = ({
  context,
  title,
  children,
}) => {
  const loadedStyles = useStyles();
  return (
    <IdPrefixProvider value={title.replace(" ", "_")}>
      <FluentProvider theme={webLightTheme}>
        <ToastProvider>
          <UserProvider context={context}>
            <ServicesProvider>
              <ModalProvider>
                <div className={styles.container}>
                  <div className={styles.wrapper}>
                    <h1 className={loadedStyles.title}>{title}</h1>
                    {children}
                  </div>
                </div>
              </ModalProvider>
            </ServicesProvider>
          </UserProvider>
        </ToastProvider>
      </FluentProvider>
    </IdPrefixProvider>
  );
};

export default WebPartWrapper;
