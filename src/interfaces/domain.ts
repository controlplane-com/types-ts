/* auto-generated */

import { Kind, Tags, Links, Regex } from './base.js';

export type CertChallengeType = 'http01' | 'dns01';

export interface DnsConfigRecord {
  type?: string;

  ttl?: number;

  host?: string;

  value?: string;

}

export interface Domain {
  id?: string;

  kind?: Kind;

  version?: number;

  description?: string;

  tags?: Tags;

  created?: Date;

  lastModified?: Date;

  links?: Links;

  name?: string;

  spec?: {
  dnsMode?: 'cname' | 'ns';

  gvcLink?: string;

  certChallengeType?: 'http01' | 'dns01';

  certificateGeneratorLink?: string;

  workloadLink?: string;

  acceptAllHosts?: boolean;

  acceptAllSubdomains?: boolean;

  ports?: ExternalPort[];

};

  status?: {
  endpoints?: {
  url: string;

  workloadLink?: string;

}[];

  status?: 'initializing' | 'ready' | 'pendingDnsConfig' | 'pendingCertificate' | 'usedByGvc' | 'warning' | 'created' | 'updated' | 'deleted' | 'errored' | 'ignored';

  warning?: string;

  statusUpdated?: Date;

  locations?: ({
  name: string;

  certificateStatus?: 'initializing' | 'ready' | 'pendingDnsConfig' | 'pendingCertificate' | 'ignored' | 'errored';

})[];

  fingerprint?: string;

  dnsConfig?: DnsConfigRecord[];

};

}

export interface DomainSpec {
  dnsMode?: 'cname' | 'ns';

  gvcLink?: string;

  certChallengeType?: 'http01' | 'dns01';

  certificateGeneratorLink?: string;

  workloadLink?: string;

  acceptAllHosts?: boolean;

  acceptAllSubdomains?: boolean;

  ports?: ExternalPort[];

}

export interface DomainStatus {
  endpoints?: {
  url: string;

  workloadLink?: string;

}[];

  status?: 'initializing' | 'ready' | 'pendingDnsConfig' | 'pendingCertificate' | 'usedByGvc' | 'warning' | 'created' | 'updated' | 'deleted' | 'errored' | 'ignored';

  warning?: string;

  statusUpdated?: Date;

  locations?: ({
  name: string;

  certificateStatus?: 'initializing' | 'ready' | 'pendingDnsConfig' | 'pendingCertificate' | 'ignored' | 'errored';

})[];

  fingerprint?: string;

  dnsConfig?: DnsConfigRecord[];

}

export type EnvoyHeaderValue = string;

export interface ExternalPort {
  number?: number;

  protocol?: 'http' | 'http2' | 'tcp';

  routes?: Route[];

  cors?: {
  allowOrigins?: {
  exact?: string;

  regex?: Regex;

}[];

  allowMethods?: string[];

  allowHeaders?: string[];

  exposeHeaders?: string[];

  maxAge?: string;

  allowCredentials?: boolean;

};

  tls?: {
  minProtocolVersion?: 'TLSV1_3' | 'TLSV1_2' | 'TLSV1_1' | 'TLSV1_0';

  cipherSuites?: ('ECDHE-ECDSA-AES256-GCM-SHA384' | 'ECDHE-ECDSA-CHACHA20-POLY1305' | 'ECDHE-ECDSA-AES128-GCM-SHA256' | 'ECDHE-RSA-AES256-GCM-SHA384' | 'ECDHE-RSA-CHACHA20-POLY1305' | 'ECDHE-RSA-AES128-GCM-SHA256' | 'AES256-GCM-SHA384' | 'AES128-GCM-SHA256' | 'TLS_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_CHACHA20_POLY1305_SHA256' | 'TLS_AES_256_GCM_SHA384' | 'TLS_AES_128_GCM_SHA256' | 'DES-CBC3-SHA' | 'ECDHE-RSA-AES128-SHA' | 'ECDHE-RSA-AES256-SHA' | 'AES128-SHA' | 'AES256-SHA')[];

  keyExchange?: 'X25519' | 'X25519MLKEM768';

  clientCertificate?: {
  secretLink?: string;

};

  serverCertificate?: {
  secretLink?: string;

};

};

}

export interface ExternalPortTLS {
  minProtocolVersion?: ExternalPortTlsMinProtocolVersion;

  cipherSuites?: ExternalPortTlsCipherSuites[];

  keyExchange?: ExternalPortTlsKeyExchange;

  clientCertificate?: {
  secretLink?: string;

};

  serverCertificate?: {
  secretLink?: string;

};

}

export type ExternalPortTlsCipherSuites = 'ECDHE-ECDSA-AES256-GCM-SHA384' | 'ECDHE-ECDSA-CHACHA20-POLY1305' | 'ECDHE-ECDSA-AES128-GCM-SHA256' | 'ECDHE-RSA-AES256-GCM-SHA384' | 'ECDHE-RSA-CHACHA20-POLY1305' | 'ECDHE-RSA-AES128-GCM-SHA256' | 'AES256-GCM-SHA384' | 'AES128-GCM-SHA256' | 'TLS_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_CHACHA20_POLY1305_SHA256' | 'TLS_AES_256_GCM_SHA384' | 'TLS_AES_128_GCM_SHA256' | 'DES-CBC3-SHA' | 'ECDHE-RSA-AES128-SHA' | 'ECDHE-RSA-AES256-SHA' | 'AES128-SHA' | 'AES256-SHA';

export type ExternalPortTlsKeyExchange = 'X25519' | 'X25519MLKEM768';

export type ExternalPortTlsMinProtocolVersion = 'TLSV1_3' | 'TLSV1_2' | 'TLSV1_1' | 'TLSV1_0';

export interface HeaderOperation {
  set?: {
  [x: string]: EnvoyHeaderValue;

};

}

export interface Route {
  replacePrefix?: string;

  regex?: string;

  prefix?: string;

  caseInsensitive?: boolean;

  workloadLink: string;

  port?: number;

  hostPrefix?: string;

  hostRegex?: string;

  headers?: {
  request?: {
  set?: {
  [x: string]: EnvoyHeaderValue;

};

};

};

  replica?: number;

  mirror?: RouteMirror[];

  canaries?: RouteCanary[];

  sessionAffinity?: RouteSessionAffinity;

}

export interface RouteCanary {
  workloadLink: string;

  port?: number;

  weight: number;

}

export interface RouteCanaryAffinity {
  cookie?: string;

  header?: string;

}

export interface RouteMirror {
  workloadLink: string;

  port?: number;

  percent: number;

}

export interface RouteSessionAffinity {
  canary: RouteCanaryAffinity;

}

