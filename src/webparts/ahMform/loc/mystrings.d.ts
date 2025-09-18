import * as React from 'react';
import { IAhMformProps } from './IAhMformProps';

declare interface IAhMformWebPartStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  DescriptionFieldLabel: string;
  AppLocalEnvironmentSharePoint: string;
  AppLocalEnvironmentTeams: string;
  AppLocalEnvironmentOffice: string;
  AppLocalEnvironmentOutlook: string;
  AppSharePointEnvironment: string;
  AppTeamsTabEnvironment: string;
  AppOfficeEnvironment: string;
  AppOutlookEnvironment: string;
  UnknownEnvironment: string;
}

declare module 'AhMformWebPartStrings' {
  const strings: IAhMformWebPartStrings;
  export = strings;
}



declare const AhMform: React.ComponentType<IAhMformProps>;
export default AhMform;
