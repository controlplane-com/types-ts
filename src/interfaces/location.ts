/* auto-generated */

import { Name, Kind, Tags, Links } from './base.js';

export interface Location {
  id?: string;

  name?: Name;

  kind?: Kind;

  version?: number;

  description?: string;

  tags?: Tags;

  created?: Date;

  lastModified?: Date;

  links?: Links;

  origin?: 'builtin' | 'default' | 'custom';

  provider?: 'aws' | 'gcp' | 'azure' | 'byok' | 'linode' | 'vultr' | 'equinix' | 'oci' | 'cpln';

  region?: string;

  spec?: {
  enabled?: boolean;

};

  status?: {
  geo?: {
  lat?: number;

  lon?: number;

  country?: string;

  state?: string;

  city?: string;

  continent?: string;

};

  ipRanges?: string[];

};

}

export interface LocationSpec {
  enabled?: boolean;

}

export interface LocationStatus {
  geo?: {
  lat?: number;

  lon?: number;

  country?: string;

  state?: string;

  city?: string;

  continent?: string;

};

  ipRanges?: string[];

}

