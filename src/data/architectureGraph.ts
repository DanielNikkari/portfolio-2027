/**
 * Graph for the interactive architecture diagram: three sections (build, evaluate,
 * operate) that contain the blocks. Same rule as architecture.ts: generic vocabulary only.
 */
export type Side = 't' | 'r' | 'b' | 'l';

/** Colour family of a node: sections and groups contain other nodes; the rest are blocks. */
export type GraphKind = 'section' | 'group' | 'block' | 'service' | 'external';

export interface GraphNode {
  id: string;
  label: string;
  kind: GraphKind;
  /** Position, relative to `parent` when there is one. */
  x: number;
  y: number;
  parent?: string;
  /** Size of section and group nodes. */
  w?: number;
  h?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  fromSide: Side;
  toSide: Side;
  label?: string;
  dashed?: boolean;
}

const BLOCK = 64;
const col = (i: number) => 48 + i * BLOCK;

const blocks = (parent: string, labels: [string, string][], kind: GraphKind = 'block') =>
  labels.map(([id, label], i): GraphNode => ({ id, label, kind, parent, x: 16, y: col(i) }));

// Parents come before their children.
export const GRAPH_NODES: GraphNode[] = [
  { id: 'build', label: 'Build', kind: 'section', x: 0, y: 0, w: 576, h: 440 },
  {
    id: 'info',
    label: 'General agent information',
    kind: 'group',
    parent: 'build',
    x: 16,
    y: 48,
    w: 256,
    h: 376,
  },
  ...blocks('info', [
    ['name', 'name'],
    ['avatar', 'avatar'],
    ['instructions', 'instructions'],
    ['description', 'description'],
    ['starters', 'conversation starters'],
  ]),
  {
    id: 'harness',
    label: 'Harness',
    kind: 'group',
    parent: 'build',
    x: 304,
    y: 48,
    w: 256,
    h: 312,
  },
  ...blocks(
    'harness',
    [
      ['models', 'models'],
      ['tools', 'tools and connectors'],
      ['libraries', 'knowledge libraries'],
      ['subagents', 'sub-agents'],
    ],
    'service',
  ),

  { id: 'evaluate', label: 'Evaluate', kind: 'section', x: 644, y: 0, w: 256, h: 300 },
  ...blocks('evaluate', [['testsets', 'test sets']]),
  {
    id: 'evalservice',
    label: 'evaluation service',
    kind: 'service',
    parent: 'evaluate',
    x: 16,
    y: 136,
  },
  { id: 'evaljobs', label: 'evaluation jobs', kind: 'block', parent: 'evaluate', x: 16, y: 224 },

  { id: 'operate', label: 'Operate', kind: 'section', x: 964, y: 0, w: 256, h: 300 },
  ...blocks('operate', [
    ['overview', 'agent overview'],
    ['feedback', 'feedback'],
    ['errors', 'errors'],
  ]),
  { id: 'agentservice', label: 'agent service', kind: 'external', x: 980, y: 400 },
];

export const GRAPH_EDGES: GraphEdge[] = [
  { from: 'build', to: 'evaluate', fromSide: 'r', toSide: 'l' },
  { from: 'evaluate', to: 'operate', fromSide: 'r', toSide: 'l' },
  { from: 'testsets', to: 'evalservice', fromSide: 'b', toSide: 't' },
  { from: 'evalservice', to: 'evaljobs', fromSide: 'b', toSide: 't', label: 'creates' },
  {
    from: 'agentservice',
    to: 'operate',
    fromSide: 't',
    toSide: 'b',
    label: 'data',
    dashed: true,
  },
];
