/* auto-generated */

import { Name, Kind, Tags, Links } from './base.js';

export interface CustomEncryptionRegion {
  keyId?: string;

}

export type DiskType = 'gp3' | 'pd-balanced' | 'pd-ssd' | 'hyperdisk-balanced' | 'PremiumV2_LRS' | 'do-block-storage' | 'hcloud-volume' | 'linode-block-storage' | 'oci-bv-balanced' | 'hostpath' | 'juicefs';

export interface FileSystem {
  name: string;

  accessMode: string;

  commandsSupported?: string[];

}

export type FileSystemType = 'ext4' | 'xfs' | 'shared';

export interface MountResources {
  maxCpu?: string;

  minCpu?: string;

  minMemory?: string;

  maxMemory?: string;

}

export interface PerformanceClass {
  name: string;

  minCapacity: number;

  maxCapacity: number;

  featuresSupported?: ('automatic-expansion' | 'snapshots')[];

}

export type PerformanceClassName = 'general-purpose-ssd' | 'high-throughput-ssd' | 'shared';

export interface PersistentVolumeStatus {
  lifecycle?: 'creating' | 'unused' | 'unbound' | 'bound' | 'deleted' | 'repairing';

  storageDeviceId?: string;

  oldStorageDeviceIds?: string[];

  resourceName?: string;

  index: number;

  currentSize: number;

  currentBytesUsed?: number;

  currentBytesFree?: number;

  iops?: number;

  throughput?: number;

  driver: string;

  diskType?: DiskType;

  volumeSnapshots?: VolumeSnapshot[];

  attributes?: {
  [x: string]: string;

};

  zone?: string;

  node?: string;

}

export interface SnapshotSpec {
  createFinalSnapshot?: boolean;

  retentionDuration?: string;

  schedule?: string;

}

export interface VolumeSet {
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
  initialCapacity: number;

  performanceClass?: PerformanceClassName;

  storageClassSuffix?: string;

  fileSystemType?: FileSystemType;

  customEncryption?: {
  regions?: {
  [x: string]: CustomEncryptionRegion;

};

};

  snapshots?: {
  createFinalSnapshot?: boolean;

  retentionDuration?: string;

  schedule?: string;

};

  autoscaling?: {
  maxCapacity?: number;

  minFreePercentage?: number;

  scalingFactor?: number;

  predictive?: {
  enabled?: boolean;

  lookbackHours?: number;

  projectionHours?: number;

  minDataPoints?: number;

  minGrowthRateGBPerHour?: number;

  scalingFactor?: number;

};

};

  mountOptions?: {
  resources?: {
  maxCpu?: string;

  minCpu?: string;

  minMemory?: string;

  maxMemory?: string;

};

};

};

  status?: VolumeSetStatus;

  gvc?: any;

}

export interface VolumeSetConfig {
  locationVolumeZoneMap?: {
  [x: string]: VolumeZoneMap;

};

}

export interface VolumeSetSpec {
  initialCapacity: number;

  performanceClass?: PerformanceClassName;

  storageClassSuffix?: string;

  fileSystemType?: FileSystemType;

  customEncryption?: {
  regions?: {
  [x: string]: CustomEncryptionRegion;

};

};

  snapshots?: {
  createFinalSnapshot?: boolean;

  retentionDuration?: string;

  schedule?: string;

};

  autoscaling?: {
  maxCapacity?: number;

  minFreePercentage?: number;

  scalingFactor?: number;

  predictive?: {
  enabled?: boolean;

  lookbackHours?: number;

  projectionHours?: number;

  minDataPoints?: number;

  minGrowthRateGBPerHour?: number;

  scalingFactor?: number;

};

};

  mountOptions?: {
  resources?: {
  maxCpu?: string;

  minCpu?: string;

  minMemory?: string;

  maxMemory?: string;

};

};

}

export interface VolumeSetStatus {
  parentId?: string;

  usedByWorkload?: string;

  workloadLinks?: string[];

  bindingId?: string;

  locations?: VolumeSetStatusLocation[];

}

export interface VolumeSetStatusLocation {
  name: string;

  volumes?: PersistentVolumeStatus[];

  desiredVolumeCount?: number;

  clusterId?: string;

}

export interface VolumeSnapshot {
  name: string;

  id?: string;

  created: Date;

  expires?: Date;

  size?: number;

  tags?: {
  [x: string]: string;

}[];

}

export interface VolumeZoneMap {
  [x: string]: string;

}

