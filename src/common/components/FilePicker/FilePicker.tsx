import * as React from "react";
import styles from "./FilePicker.module.scss";
import { IFilePicker } from "./IFilePicker";
import { useRef, useState } from "react";
import { Input, mergeClasses } from "@fluentui/react-components";

const FilePicker: React.FC<IFilePicker> = ({
  fileTypes,
  name,
  value,
  onChange,
}) => {
  const [file, setFile] = useState(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <label>
      <Input
        className={mergeClasses(styles.filePickerInput )}
        value={file?.name ? file.name : "Add a file"}
        readOnly
        onClick={() => fileInputRef.current?.click()}
      />
      <input
        type="file"
        accept={fileTypes}
        name={name}
        className={styles.hide}
        ref={fileInputRef}
        onChange={(e) => {
          if (e.target.files) {
            onChange(name, e.target.files[0]);
            setFile(e.target.files[0]);
          } else {
            onChange(name, undefined);
            setFile(undefined);
          }
        }}
      />
    </label>
  );
};

export default FilePicker;
