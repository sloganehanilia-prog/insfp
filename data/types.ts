export type Level = 'débutant' | 'intermédiaire' | 'avancé' | 'pro';
export type Device = 'Switch' | 'Routeur' | 'Switch L3';
export interface CiscoCommand {
  id: string;
  command: string;
  mode: string;
  device: Device[];
  level: Level;
  syntax: string;
  parameters?: {name:string; meaning:string}[];
  description: string;
  details: string;
  example: string;
  output?: string;
  undo?: string;
  verify?: string;
  warnings?: string[];
  tags: string[];
  versionNote?: string;
}
export type Topology = { label:string; nodes:{label:string; note?:string}[]; caption:string };
export type Reference = {name:string;url:string};
export type ChapterContent = {
  lead:string;
  explanation:string[];
  topology:Topology;
  commands:CiscoCommand[];
  config:{intro:string; code?:string};
  verification:string[];
  troubleshooting:string[];
  exam:string[];
  references:Reference[];
};
export type Chapter = { number:number; slug:string; title:string; level:Level; content?:ChapterContent };
