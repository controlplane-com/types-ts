/* auto-generated */

import { Name } from './base.js';

export interface Valkey {
  name?: Name;

  gvc?: any;

  spec?: {
  mode: 'sentinel' | 'cluster';

  persistence?: {
  enabled?: boolean;

  capacity: number;

};

  defaultOptions: {
  memory?: string;

  cpu?: string;

  suspend?: boolean;

  replicas?: number;

};

  localOptions?: ValkeyLocalOptions[];

  evictionPolicy?: 'noeviction' | 'allkey-lru' | 'allkeys-lfu' | 'volatile-lru' | 'volatile-lfu' | 'allkeys-random' | 'volatile-random' | 'volatile-ttl';

  advancedConfiguration?: string;

};

  status?: {
};

}

export interface ValkeyLocalOptions {
  memory?: string;

  cpu?: string;

  suspend?: boolean;

  replicas?: number;

  location?: string;

}

export interface ValkeyOptions {
  memory?: string;

  cpu?: string;

  suspend?: boolean;

  replicas?: number;

}

export interface ValkeyPersistenceOptions {
  enabled?: boolean;

  capacity: number;

}

export interface ValkeySpec {
  mode: 'sentinel' | 'cluster';

  persistence?: {
  enabled?: boolean;

  capacity: number;

};

  defaultOptions: {
  memory?: string;

  cpu?: string;

  suspend?: boolean;

  replicas?: number;

};

  localOptions?: ValkeyLocalOptions[];

  evictionPolicy?: 'noeviction' | 'allkey-lru' | 'allkeys-lfu' | 'volatile-lru' | 'volatile-lfu' | 'allkeys-random' | 'volatile-random' | 'volatile-ttl';

  advancedConfiguration?: string;

}

export interface ValkeyStatus {
}

