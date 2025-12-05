import {
  Avatar,
  Spinner,
  Tag,
  TagPicker,
  TagPickerControl,
  TagPickerGroup,
  TagPickerInput,
  TagPickerList,
  TagPickerOption,
  TagPickerProps,
} from "@fluentui/react-components";
import * as React from "react";

import { IPeoplePicker } from "./IPeoplePicker";
import styles from "./PeoplePicker.module.scss";
import { useEffect } from "react";
import { User } from "../../types/User";

export const PeoplePicker: React.FC<IPeoplePicker> = ({
  items,
  isLoading,
  placeholder,
  name,
  value,
  isMultiselect,
  disabled,
  onChange,
}) => {
  const getName = (id: string): string => {
    const selected = items.filter((item) => String(item.Id) === id);
    if (selected.length > 0) return selected[0]?.Title;
    return "";
  };

  const [filteredItems, setFilteredItems] = React.useState<User[]>([]);
  const [query, setQuery] = React.useState<string>("");
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>(
    value?.map(String)
  );

  const onOptionSelect: TagPickerProps["onOptionSelect"] = (e, data) => {
    if (data.value === "no-matches") {
      return;
    }
    if (!isMultiselect) {
      if (data.selectedOptions.length > 1) {
        setSelectedOptions([data.value]);
        onChange(name, parseInt(data.value));
      } else if (data.selectedOptions.length === 1) {
        setSelectedOptions(data.selectedOptions);
        onChange(name, parseInt(data.selectedOptions[0]));
      } else {
        setSelectedOptions(data.selectedOptions);
        onChange(name, null);
      }
    } else {
      setSelectedOptions(data.selectedOptions);
      onChange(
        name,
        data.selectedOptions?.map((item) => parseInt(item))
      );
    }
    setQuery("");
  };

  useEffect(() => {
    setSelectedOptions(value?.map(String));
  }, [value]);

  useEffect(() => {
    if (query === "") {
      setFilteredItems(items);
      return;
    }
    setFilteredItems(
      items.filter((item) =>
        item?.Title.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, items]);

  return (
    <>
      <TagPicker
        disabled={disabled}
        onOptionSelect={onOptionSelect}
        selectedOptions={selectedOptions}
      >
        <TagPickerControl>
          <TagPickerGroup aria-label="Selected Employees">
            {selectedOptions?.map((option) => (
              <Tag
                key={option}
                shape="rounded"
                media={
                  <Avatar aria-hidden name={getName(option)} color="colorful" />
                }
                value={option}
              >
                {getName(option)}
              </Tag>
            ))}
          </TagPickerGroup>
          <TagPickerInput
            autoComplete="off"
            placeholder={placeholder}
            aria-label="Select Employees"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </TagPickerControl>
        <TagPickerList className={styles.optionList}>
          {isLoading ? (
            <Spinner />
          ) : filteredItems.length < 1 ? (
            <TagPickerOption value="no-matches">
              {"We couldn't find any matches..."}
            </TagPickerOption>
          ) : (
            filteredItems?.map((item) => (
              <TagPickerOption
                key={item.Id}
                media={
                  <Avatar
                    shape="square"
                    aria-hidden
                    name={item?.Title}
                    color="colorful"
                  />
                }
                value={item.Id.toString()}
              >
                {item?.Title ?? ""}
              </TagPickerOption>
            ))
          )}
        </TagPickerList>
      </TagPicker>
    </>
  );
};

export default PeoplePicker;
