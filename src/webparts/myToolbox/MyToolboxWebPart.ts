import * as React from "react";
import * as ReactDom from "react-dom";
import { Version } from "@microsoft/sp-core-library";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";

import MyToolbox from "./components/MyToolbox";
import { IMyToolboxProps } from "./components/IMyToolboxProps";

export interface IMyToolboxWebPartProps {
  description: string;
}

export default class MyToolboxWebPart extends BaseClientSideWebPart<IMyToolboxWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IMyToolboxProps> = React.createElement(
      MyToolbox,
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
