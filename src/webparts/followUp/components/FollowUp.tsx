import * as React from "react";
import type { IFollowUpProps } from "./IFollowUpProps";
import WebPartWrapper from "../../../common/components/WebPartWrapper/WebPartWrapper";
import FollowUpWrapper from "./FollowUpWrapper/FollowUpWrapper";

const FollowUp: React.FC<IFollowUpProps> = ({ context, props }) => {

  return (
    <WebPartWrapper context={context} title={props.title}>
        <FollowUpWrapper lists={props.lists} />
    </WebPartWrapper>
  );
};

export default FollowUp;
