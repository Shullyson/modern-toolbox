import {
  InputOnChangeData,
  SearchBox,
  SearchBoxChangeEvent,
} from "@fluentui/react-components";
import * as React from "react";

import { ISearchBar } from "./ISearchBar";
import styles from "./SearchBar.module.scss";
import { useEffect } from "react";

const SearchBar: React.FC<ISearchBar> = ({ searchTerm, onSearchChange }) => {
  const [value, setValue] = React.useState<string>(searchTerm);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (value) onSearchChange(value);
      else onSearchChange("");
    }, 500);

    return () => {
      clearTimeout(timeout);
    };
  }, [value]);

  const handleChange = (
    _: SearchBoxChangeEvent,
    data: InputOnChangeData
  ): void => {
    setValue(data.value);
  };

  return (
    <SearchBox
      className={styles.searchBar}
      placeholder="Search..."
      value={value}
      onChange={handleChange}
    />
  );
};

export default SearchBar;
