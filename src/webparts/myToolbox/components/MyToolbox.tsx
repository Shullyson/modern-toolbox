import * as React from "react";

import { IMyToolboxProps } from "./IMyToolboxProps";
import WebPartWrapper from "../../../common/components/WebPartWrapper/WebPartWrapper";
import ProjectList from "../../../common/components/ProjectList/ProjectList";

const UserWebPart: React.FC<IMyToolboxProps> = ({ context }) => {
  return (
    <WebPartWrapper title="My Projects" context={context}>
      <ProjectList />
    </WebPartWrapper>
  );
};

export default UserWebPart;
