import { TabList, Tab } from "@fluentui/react-components";
import * as React from "react";
import FollowUpList from "../../../../common/components/FollowUpList/FollowUpList";
import useDepartments from "../../../../common/hooks/useDepartments";
import styles from "./FollowUpWrapper.module.scss";
import { IFollowUpWrapper } from "./IFollowUpWrapper";
import SearchBar from "../../../../common/components/SearchBar/SearchBar";

const FollowUpWrapper: React.FC<IFollowUpWrapper> = ({ lists }) => {
  const departments = useDepartments();
  const [activeTab, setActiveTab] = React.useState("");
  const [query, setQuery] = React.useState("");

  const numOfLists = React.useState<number>(
    lists.reduce((acc, list) => acc + (list.show ? 1 : 0), 0)
  )[0];

  return (
    <div className={styles.projectListContainer}>
      <div className={styles.projectListRow}>
        <SearchBar searchTerm={query} onSearchChange={setQuery}/>
      </div>
      <TabList
        className={styles.tabList}
        selectedValue={activeTab}
        onTabSelect={(_, data) => {
          if (data.value === activeTab) return;
          setActiveTab(data.value as string);
        }}
      >
        <Tab value={""}>All</Tab>
        {!departments.loading &&
          departments.departments?.map((department) => (
            <Tab key={department.Id} value={department.Title}>
              {department?.Title}
            </Tab>
          ))}
      </TabList>
      <div className={styles.followUpListsContainer}>
        {lists.map(
          (list, index) =>
            list.show && (
              <FollowUpList
                key={index}
                title={list.title}
                filter={
                  list.filter +
                  (activeTab
                    ? ` and ProjectDepartment/Title eq '${activeTab}'`
                    : "") +
                  (query
                    ? ` and (substringof('${query}', WBScode) or substringof('${query}', Title))`
                    : "")
                }
                style={{
                  width: `calc(calc(${100 / numOfLists}%) - calc(${
                    numOfLists - 1
                  }rem / ${numOfLists}))`,
                }}
              />
            )
        )}
      </div>
    </div>
  );
};

export default FollowUpWrapper;
