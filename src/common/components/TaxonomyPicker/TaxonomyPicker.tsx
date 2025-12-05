import * as React from "react";
import useProjectCompanies from "../../hooks/useProjectCompanies";
import { Combobox, Option, Spinner } from "@fluentui/react-components";
import { ITaxonomyPicker } from "./ITaxonomyPicker";
import { useEffect } from "react";
import styles from "./TaxonomyPicker.module.scss";
import { DEFAULT_COMPANY_LABEL } from "../../constants";

const TaxonomyPicker: React.FC<ITaxonomyPicker> = ({
  name,
  value,
  placeholder,
  onChange,
  disabled = false,
}) => {
  const projectCompanies = useProjectCompanies();

  const [query, setQuery] = React.useState<string>(value);
  const [filteredItems, setFilteredItems] = React.useState(
    projectCompanies.projectCompanies
  );

  useEffect(() => {
    projectCompanies.init();
  }, []);

  useEffect(() => {
    setFilteredItems(
      projectCompanies.projectCompanies.filter((item) =>
        item.labels[0].name.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [projectCompanies.projectCompanies, query]);

  useEffect(() => {
    if (disabled && DEFAULT_COMPANY_LABEL) {
      const temp = projectCompanies.projectCompanies.find(
        (item) => item.labels[0].name === DEFAULT_COMPANY_LABEL
      );
      if (!temp) return;
      setQuery(temp?.labels[0].name ?? "");
      onChange(name, {
        Label: temp?.labels[0].name ?? "",
        TermGuid: temp?.id ?? "",
        WssId: -1,
      });
    } 
  }, [disabled]);

  return (
    <Combobox
      disabled={disabled}
      placeholder={placeholder}
      autoComplete="off"
      onChange={(e) => {
        setQuery(e.target.value);
      }}
      value={query}
      onOptionSelect={(e, data) => {
        if (!data.optionValue) return;
        setQuery(data.optionText ?? "");
        onChange(name, {
          Label: data.optionText ?? "",
          TermGuid: data.optionValue ?? "",
          WssId: -1,
        });
      }}
    >
      {projectCompanies.isLoading ? (
        <Option disabled text="">
          <Spinner />
        </Option>
      ) : filteredItems.length === 0 ? (
        <Option disabled text="">
          No options found...
        </Option>
      ) : (
        filteredItems?.map((item) => (
          <Option key={item.id} value={item.id} className={styles.option}>
            {item.labels[0].name}
          </Option>
        ))
      )}
    </Combobox>
  );
};

export default TaxonomyPicker;
