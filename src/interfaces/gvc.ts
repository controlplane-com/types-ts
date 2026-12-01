/* auto-generated */

import { Name, Kind, Tags, Links } from './base.js';
import { Query } from './query.js';
import { Tracing } from './tracing.js';
import { EnvoyFilters } from './envoy.js';
import { EnvVar } from './env.js';

export interface Gvc {
  id?: string;

  name?: Name;

  kind?: Kind;

  version?: number;

  description?: string;

  tags?: Tags;

  created?: Date;

  lastModified?: Date;

  links?: Links;

  alias?: string;

  spec?: {
  staticPlacement?: {
  locationLinks?: string[];

  locationQuery?: Query;

  locationOptions?: LocationOptions;

};

  pullSecretLinks?: string[];

  domain?: string;

  endpointNamingFormat?: 'default' | 'legacy' | 'org';

  aliasWorkloadLink?: string;

  tracing?: Tracing;

  sidecar?: {
  envoy?: EnvoyFilters;

};

  env?: EnvVar[];

  loadBalancer?: {
  dedicated?: boolean;

  multiZone?: {
  enabled?: boolean;

};

  trustedProxies?: number;

  redirect?: {
  class?: {
  status5xx?: string;

  status401?: string;

};

};

  ipSet?: string;

};

  keda?: {
  enabled?: boolean;

  identityLink?: string;

  secrets?: string[];

};

};

  status?: {
  [x: string]: any;

};

}

export interface GvcConfig {
  clusters?: {
  [x: string]: GvcConfigClusterEntry;

};

  preferredClusters?: {
  [x: string]: GvcConfigPreferredClusterEntry;

};

  proxy?: {
  minCpu?: number;

};

  loadBalancer?: {
  distributedIngress?: boolean;

  deploymentCount?: number;

  minScale?: number;

  maxScale?: number;

  minCpu?: string;

  minMemory?: string;

  readinessProbe?: {
  timeoutSeconds?: number;

  failureThreshold?: number;

  successThreshold?: number;

};

  livenessProbe?: {
  timeoutSeconds?: number;

  failureThreshold?: number;

  successThreshold?: number;

};

};

  thinProvision?: number;

  largeDiskSize?: string;

  capacityAI?: {
  memToCpuRatio?: number;

};

  spire?: boolean;

}

export interface GvcConfigCapacityAi {
  memToCpuRatio?: number;

}

export interface GvcConfigClusterEntry {
  clusterId?: string;

  since?: Date;

}

export interface GvcConfigPreferredClusterEntry {
  clusterId?: string;

}

export interface GvcLoadBalancerConfig {
  distributedIngress?: boolean;

  deploymentCount?: number;

  minScale?: number;

  maxScale?: number;

  minCpu?: string;

  minMemory?: string;

  readinessProbe?: {
  timeoutSeconds?: number;

  failureThreshold?: number;

  successThreshold?: number;

};

  livenessProbe?: {
  timeoutSeconds?: number;

  failureThreshold?: number;

  successThreshold?: number;

};

}

export interface GvcLoadBalancerProbe {
  timeoutSeconds?: number;

  failureThreshold?: number;

  successThreshold?: number;

}

export interface GvcSpec {
  staticPlacement?: {
  locationLinks?: string[];

  locationQuery?: Query;

  locationOptions?: LocationOptions;

};

  pullSecretLinks?: string[];

  domain?: string;

  endpointNamingFormat?: 'default' | 'legacy' | 'org';

  aliasWorkloadLink?: string;

  tracing?: Tracing;

  sidecar?: {
  envoy?: EnvoyFilters;

};

  env?: EnvVar[];

  loadBalancer?: {
  dedicated?: boolean;

  multiZone?: {
  enabled?: boolean;

};

  trustedProxies?: number;

  redirect?: {
  class?: {
  status5xx?: string;

  status401?: string;

};

};

  ipSet?: string;

};

  keda?: {
  enabled?: boolean;

  identityLink?: string;

  secrets?: string[];

};

}

export interface GvcStatus {
  [x: string]: any;

}

export type LocationOptions = LocationOptionsItem[];

export interface LocationOptionsItem {
  locationLink: string;

  routingTier?: number;

  latencyOffsetMs?: number;

  latencyToleranceMs?: number;

}

export interface StaticPlacement {
  locationLinks?: string[];

  locationQuery?: Query;

  locationOptions?: LocationOptions;

}

