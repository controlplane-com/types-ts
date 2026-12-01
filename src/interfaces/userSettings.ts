/* auto-generated */

import { Links } from './base.js';

export interface UserSettings {
  kind?: 'userSettings';

  version?: number;

  created?: Date;

  lastModified?: Date;

  links?: Links;

  global?: {
  [x: string]: any;

};

  orgs?: {
  [x: string]: UserSettingsOrg;

};

}

export interface UserSettingsOrg {
  [x: string]: any;

}

