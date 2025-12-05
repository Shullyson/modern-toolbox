import * as React from "react";
import { IFileOpener } from "./IFileOpener";
import useModal from "../../hooks/useModal";
import FileOpenerModal from "../Modals/FileOpenerModal/FileOpenerModal";
/* eslint-disable react/jsx-no-target-blank */

const FileOpener: React.FC<IFileOpener> = ({ urls, children }) => {
  const { showModal } = useModal();
  if (urls.length === 0) {
    return <></>;
  } else if (urls.length === 1) {
    return (
      <a target="_blank" href={urls[0]} style={{ gridColumn: "1 / 2" }}>
        {children}
      </a>
    );
  } else {
    return (
      <div onClick={() => showModal(<FileOpenerModal urls={urls} />)}>
        {children}
      </div>
    );
  }
};

export default FileOpener;
