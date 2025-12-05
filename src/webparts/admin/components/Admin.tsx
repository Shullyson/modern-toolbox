import * as React from "react";
import type { IAdminProps } from "./IAdminProps";
import WebPartWrapper from "../../../common/components/WebPartWrapper/WebPartWrapper";
import ProjectList from "../../../common/components/ProjectList/ProjectList";

const Admin: React.FC<IAdminProps> = ({ context }) => {
  return (
    <WebPartWrapper title={"Admin Dashboard"} context={context}>
      <ProjectList isAdmin />
    </WebPartWrapper>
  );
};

export default Admin;
