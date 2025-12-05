import {
  Dropdown,
  Option,
  OptionOnSelectData,
  SelectionEvents,
  Spinner,
} from "@fluentui/react-components";
import * as React from "react";

import styles from "./Dropdown.module.scss";
import { IDropdown } from "./IDropdown";
import { useState } from "react";

const CustomDropdown: React.FC<IDropdown> = ({
  items,
  isLoading,
  placeholder,
  name,
  value,
  onChange,
}) => {
  const [selected, setSelected] = useState<string>(value?.Title || "");

  return (
    <Dropdown
      placeholder={placeholder}
      name={name}
      value={selected}
      onOptionSelect={(_: SelectionEvents, data: OptionOnSelectData) => {
        setSelected(data.optionText || "");
        if (data.optionValue === undefined || data.optionText === undefined)
          onChange(name, undefined);
        else
          onChange(name, {
            Id: Number(data.optionValue),
            Title: data.optionText,
          });
      }}
    >
      {isLoading ? (
        <Option className={styles.option} disabled text="">
          <Spinner />
        </Option>
      ) : (
        items?.map((item) => (
          <Option
            className={styles.option}
            key={item.Id}
            value={String(item.Id)}
          >
            {item?.Title}
          </Option>
        ))
      )}
    </Dropdown>
  );
};

export default CustomDropdown;
