import * as React from "react";
import * as ReactDom from "react-dom";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";

import FollowUp from "./components/FollowUp";
import { IFollowUpProps } from "./components/IFollowUpProps";
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown,
  PropertyPaneToggle,
} from "@microsoft/sp-property-pane";
import { FollowUpFilters } from "../../common/enums";

export default class FollowUpWebPart extends BaseClientSideWebPart<IFollowUpWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IFollowUpProps> = React.createElement(
      FollowUp,
      {
        context: this.context,
        props: this.properties,
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  public async onInit(): Promise<void> {
    await super.onInit();

    if (!this.properties.lists) {
      this.properties.lists = [
        { show: true, filter: FollowUpFilters.Pipeline, title: "Pipeline" },
        {
          show: true,
          filter: FollowUpFilters.InProgress,
          title: "In Progress",
        },
        { show: true, filter: FollowUpFilters.Closed, title: "Closed" },
      ];
    }
  }

  protected onPropertyPaneFieldChanged(
    propertyPath: string,
    oldValue: boolean,
    newValue: boolean
  ): void {
    const showIndex = propertyPath.match(/lists\[(\d+)\]\.show/);
    if (showIndex && newValue === false) {
      const index = parseInt(showIndex[1]);
      this.properties.lists[index].filter = "";
      this.properties.lists[index].title = "";
    }

    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    const options = [
      { key: FollowUpFilters.Pipeline, text: "Pipeline" },
      { key: FollowUpFilters.InProgress, text: "In Progress" },
      { key: FollowUpFilters.Closed, text: "Closed" },
      { key: FollowUpFilters.Archived, text: "Archived" },
    ];
    return {
      pages: [
        {
          groups: [
            {
              groupName: "General Properties",
              groupFields: [
                PropertyPaneTextField("title", {
                  label: "Title",
                }),
              ],
            },
            ...this.properties.lists.map((list, index) => ({
              groupName: `List ${index + 1}`,
              groupFields: [
                PropertyPaneToggle(`lists[${index}].show`, {
                  label: "Show",
                }),
                ...(list.show
                  ? [
                      PropertyPaneTextField(`lists[${index}].title`, {
                        label: "Title",
                      }),
                      PropertyPaneDropdown(`lists[${index}].filter`, {
                        label: "Filter",
                        options: options,
                      }),
                    ]
                  : []),
              ],
            })),
          ],
        },
      ],
    };
  }
}

export interface IFollowUpWebPartProps {
  title: string;
  lists: {
    show: boolean;
    filter: string;
    title: string;
  }[];
}
