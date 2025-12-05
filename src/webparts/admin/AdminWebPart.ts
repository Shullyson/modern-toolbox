import * as React from "react";
import * as ReactDom from "react-dom";
import { Version } from "@microsoft/sp-core-library";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";

import Admin from "./components/Admin";
import { IAdminProps } from "./components/IAdminProps";

export interface IAdminWebPartProps {
  description: string;
}

export default class AdminWebPart extends BaseClientSideWebPart<IAdminWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IAdminProps> = React.createElement(
      Admin,
      {
        context: this.context,
      }
    );
    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
  }
}
