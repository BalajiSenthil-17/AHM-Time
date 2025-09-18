import * as React from 'react';
import * as ReactDom from 'react-dom';

import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';


import { IAhMformProps } from './components/IAhMformProps';

import { sp } from '@pnp/pnpjs';
import AhMform from "./components/AhMform";


export interface IAhMformWebPartProps {
  description: string;
}

export default class AhMformWebPart extends BaseClientSideWebPart<IAhMformWebPartProps> {


  public render(): void {
    const element: React.ReactElement<IAhMformProps> = React.createElement(
      AhMform,
      {
        // context: this.context,
        mainSiteUrl: this.context.pageContext.web.absoluteUrl,
        description: this.properties.description,
        isDarkTheme: this.context.sdks?.microsoftTeams?.context?.theme === "dark" || false,
        environmentMessage: "",
        hasTeamsContext: !!this.context.sdks?.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName
      }
    );

    ReactDom.render(element, this.domElement);
  }
  protected onInit(): Promise<void> {
    sp.setup({
      spfxContext: this.context as any
    })
    return super.onInit()

  }
}