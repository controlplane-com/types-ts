/* auto-generated */

import { Name } from './base.js';

export type EnvCollection = EnvVar[];

export interface EnvFromSource {
  secretRef: {
  name: Name;

};

}

export type EnvName = string;

export interface EnvVar {
  name: EnvName;

  value?: string;

}

