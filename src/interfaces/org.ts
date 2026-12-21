/* auto-generated */

import { Kind, Tags, Links } from './base.js';
import { S3Logging, CoralogixLogging, DatadogLogging, LogzioLogging, ElasticLogging, CloudWatchLogging, FluentdLogging, StackdriverLogging, SyslogLogging, OpenTelemetryLogging, LokiLogging } from './orgLogging.js';
import { Tracing } from './tracing.js';

export interface AuthConfig {
  domainAutoMembers?: string[];

  samlOnly?: boolean;

  allowedProviders?: string[];

}

export interface ObservabilityConfig {
  logsRetentionDays?: number;

  metricsRetentionDays?: number;

  tracesRetentionDays?: number;

  defaultAlertEmails?: string[];

}

export interface Org {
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
  logging?: {
  s3?: S3Logging;

  coralogix?: CoralogixLogging;

  datadog?: DatadogLogging;

  logzio?: LogzioLogging;

  elastic?: ElasticLogging;

  cloudWatch?: CloudWatchLogging;

  fluentd?: FluentdLogging;

  stackdriver?: StackdriverLogging;

  syslog?: SyslogLogging;

  opentelemetry?: OpenTelemetryLogging;

  loki?: LokiLogging;

};

  extraLogging?: OrgSpecLogging[];

  tracing?: Tracing;

  sessionTimeoutSeconds?: number;

  authConfig?: {
  domainAutoMembers?: string[];

  samlOnly?: boolean;

  allowedProviders?: string[];

};

  observability?: {
  logsRetentionDays?: number;

  metricsRetentionDays?: number;

  tracesRetentionDays?: number;

  defaultAlertEmails?: string[];

};

  security?: {
  threatDetection?: {
  enabled: boolean;

  minimumSeverity?: 'warning' | 'error' | 'critical';

  syslog?: {
  transport?: 'tcp' | 'udp';

  host: string;

  port: number;

};

};

};

};

  status?: {
  accountLink?: string;

  active?: boolean;

  endpointPrefix?: string;

  plan?: string;

};

}

export interface OrgClusterIstioShards {
  [x: string]: string;

}

export interface OrgConfig {
  awsPrivateLinks?: string[];

  gcpServiceConnects?: string[];

  quotaOverrides?: QuotaOverride[];

  istioShards?: OrgIstioShards;

  clusters?: {
  [x: string]: string[];

};

}

export interface OrgIstioShards {
  [x: string]: OrgClusterIstioShards;

}

export interface OrgSpec {
  logging?: {
  s3?: S3Logging;

  coralogix?: CoralogixLogging;

  datadog?: DatadogLogging;

  logzio?: LogzioLogging;

  elastic?: ElasticLogging;

  cloudWatch?: CloudWatchLogging;

  fluentd?: FluentdLogging;

  stackdriver?: StackdriverLogging;

  syslog?: SyslogLogging;

  opentelemetry?: OpenTelemetryLogging;

  loki?: LokiLogging;

};

  extraLogging?: OrgSpecLogging[];

  tracing?: Tracing;

  sessionTimeoutSeconds?: number;

  authConfig?: {
  domainAutoMembers?: string[];

  samlOnly?: boolean;

  allowedProviders?: string[];

};

  observability?: {
  logsRetentionDays?: number;

  metricsRetentionDays?: number;

  tracesRetentionDays?: number;

  defaultAlertEmails?: string[];

};

  security?: {
  threatDetection?: {
  enabled: boolean;

  minimumSeverity?: 'warning' | 'error' | 'critical';

  syslog?: {
  transport?: 'tcp' | 'udp';

  host: string;

  port: number;

};

};

};

}

export interface OrgSpecLogging {
  s3?: S3Logging;

  coralogix?: CoralogixLogging;

  datadog?: DatadogLogging;

  logzio?: LogzioLogging;

  elastic?: ElasticLogging;

  cloudWatch?: CloudWatchLogging;

  fluentd?: FluentdLogging;

  stackdriver?: StackdriverLogging;

  syslog?: SyslogLogging;

  opentelemetry?: OpenTelemetryLogging;

  loki?: LokiLogging;

}

export interface OrgStatus {
  accountLink?: string;

  active?: boolean;

  endpointPrefix?: string;

  plan?: string;

}

export interface QuotaOverride {
  name: string;

  max: number;

}

export interface ThreatDetection {
  enabled: boolean;

  minimumSeverity?: 'warning' | 'error' | 'critical';

  syslog?: {
  transport?: 'tcp' | 'udp';

  host: string;

  port: number;

};

}

