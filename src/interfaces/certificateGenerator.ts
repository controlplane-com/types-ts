/* auto-generated */

import { Name, Kind, Tags, Links } from './base.js';

export interface AcmeChallenge {
  http01?: {
};

  dns01?: {
  provider?: Dns01Provider;

  route53?: {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

};

  cloudDns?: {
  project: string;

  secretLink: string;

};

  azureDns?: {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

};

  cloudflare?: {
  secretLink: string;

};

};

}

export interface AcmeGenerator {
  server: string;

  email?: string;

  externalAccountBinding?: {
  keyId: string;

  secretLink: string;

};

  challenge: {
  http01?: {
};

  dns01?: {
  provider?: Dns01Provider;

  route53?: {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

};

  cloudDns?: {
  project: string;

  secretLink: string;

};

  azureDns?: {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

};

  cloudflare?: {
  secretLink: string;

};

};

};

}

export interface AzureDnsDns01 {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

}

export interface CertificateGenerator {
  id?: string;

  name?: Name;

  kind?: Kind;

  version?: number;

  description?: string;

  tags?: Tags;

  created?: Date;

  lastModified?: Date;

  links?: Links;

  spec: {
  provider: CertificateGeneratorProvider;

  acme?: {
  server: string;

  email?: string;

  externalAccountBinding?: {
  keyId: string;

  secretLink: string;

};

  challenge: {
  http01?: {
};

  dns01?: {
  provider?: Dns01Provider;

  route53?: {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

};

  cloudDns?: {
  project: string;

  secretLink: string;

};

  azureDns?: {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

};

  cloudflare?: {
  secretLink: string;

};

};

};

};

};

  status?: {
  ready?: boolean;

  message?: string;

  lastUpdated?: Date;

};

}

export type CertificateGeneratorProvider = 'acme';

export interface CertificateGeneratorSpec {
  provider: CertificateGeneratorProvider;

  acme?: {
  server: string;

  email?: string;

  externalAccountBinding?: {
  keyId: string;

  secretLink: string;

};

  challenge: {
  http01?: {
};

  dns01?: {
  provider?: Dns01Provider;

  route53?: {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

};

  cloudDns?: {
  project: string;

  secretLink: string;

};

  azureDns?: {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

};

  cloudflare?: {
  secretLink: string;

};

};

};

};

}

export interface CertificateGeneratorStatus {
  ready?: boolean;

  message?: string;

  lastUpdated?: Date;

}

export interface CloudDnsDns01 {
  project: string;

  secretLink: string;

}

export interface CloudflareDns01 {
  secretLink: string;

}

export interface Dns01Challenge {
  provider?: Dns01Provider;

  route53?: {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

};

  cloudDns?: {
  project: string;

  secretLink: string;

};

  azureDns?: {
  resourceGroupName: string;

  hostedZoneName?: string;

  secretLink: string;

};

  cloudflare?: {
  secretLink: string;

};

}

export type Dns01Provider = 'cpln' | 'route53' | 'cloudDns' | 'azureDns' | 'cloudflare';

export interface ExternalAccountBinding {
  keyId: string;

  secretLink: string;

}

export interface Http01Challenge {
}

export interface Route53Dns01 {
  region: string;

  hostedZoneId?: string;

  secretLink: string;

}

