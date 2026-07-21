export interface PrototypeInfo {
  id: string;
  number: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  revisedDescription: string;
  accentColor: string;
  logoText: string;
  logoColor: string;
  hoverColor: string;
}

export type VersionType = 'v1' | 'v2';

export interface ActiveSimulation {
  prototypeId: string;
  version: VersionType;
}
