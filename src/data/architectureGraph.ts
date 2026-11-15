/**
 * Graphs for the interactive architecture diagram. The overview is the highest layer:
 * experiences, integration kit and services. Agent Studio drills into three sections
 * (build, evaluate, operate) that contain the blocks. Same rule as architecture.ts: generic vocabulary only.
 */
export type Side = 't' | 'r' | 'b' | 'l';

/** Colour family of a node: sections and groups contain other nodes; the rest are blocks. */
export type GraphKind = 'section' | 'group' | 'block' | 'service' | 'external';

export type ViewId = 'overview' | 'studio' | 'assist';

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
  /** Clicking this node opens the named view. */
  opens?: ViewId;
}

export interface GraphEdge {
  from: string;
  to: string;
  fromSide: Side;
  toSide: Side;
  label?: string;
  dashed?: boolean;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

const BLOCK = 64;
const col = (i: number) => 48 + i * BLOCK;

const blocks = (
  parent: string,
  labels: [string, string][],
  kind: GraphKind = 'block',
  w?: number,
) => labels.map(([id, label], i): GraphNode => ({ id, label, kind, parent, x: 16, y: col(i), w }));

// Parents come before their children.
const STUDIO_NODES: GraphNode[] = [
  { id: 'nx', label: 'served with Nx', kind: 'external', x: 0, y: -100, w: 224 },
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

  { id: 'evaluate', label: 'Evaluate', kind: 'section', x: 644, y: 0, w: 256, h: 248 },
  ...blocks('evaluate', [['testsets', 'test sets']]),
  { id: 'evaljobs', label: 'evaluation jobs', kind: 'block', parent: 'evaluate', x: 16, y: 136 },

  { id: 'operate', label: 'Operate', kind: 'section', x: 964, y: 0, w: 256, h: 248 },
  ...blocks('operate', [
    ['overview', 'agent overview'],
    ['feedback', 'feedback'],
    ['errors', 'errors'],
  ]),
];

const STUDIO_EDGES: GraphEdge[] = [
  { from: 'build', to: 'evaluate', fromSide: 'r', toSide: 'l' },
  { from: 'evaluate', to: 'operate', fromSide: 'r', toSide: 'l' },
  { from: 'testsets', to: 'evaljobs', fromSide: 'b', toSide: 't' },
];

// Overview stays generic on purpose: no auth, internal service names or numbers.
// TODO: confirm with the employer before publishing any more detail.
const OVERVIEW_NODES: GraphNode[] = [
  { id: 'experiences', label: 'Experiences', kind: 'section', x: 0, y: 0, w: 256, h: 264 },
  {
    id: 'studio',
    label: 'Trimble Agent Studio',
    kind: 'block',
    parent: 'experiences',
    x: 16,
    y: 48,
    opens: 'studio',
  },
  {
    id: 'assist',
    label: 'Trimble Assist',
    kind: 'block',
    parent: 'experiences',
    x: 16,
    y: 112,
    opens: 'assist',
  },
  { id: 'embedded', label: 'Embedded UI', kind: 'block', parent: 'experiences', x: 16, y: 176 },

  { id: 'kit', label: 'Integration kit', kind: 'section', x: 352, y: 0, w: 256, h: 184 },
  ...blocks('kit', [
    ['sdk', 'SDK'],
    ['chatui', 'UI component library'],
  ]),

  { id: 'services', label: 'Services', kind: 'section', x: 704, y: 0, w: 288, h: 376 },
  ...blocks(
    'services',
    [
      ['agent', 'Agent Service'],
      ['model', 'Model Service'],
      ['tools', 'Tools Service'],
      ['knowledge', 'Knowledge Service'],
      ['evals', 'Evaluation Service'],
    ],
    'service',
    256,
  ),
];

const OVERVIEW_EDGES: GraphEdge[] = [
  { from: 'experiences', to: 'sdk', fromSide: 'r', toSide: 'l', label: 'all use' },
  { from: 'sdk', to: 'services', fromSide: 'r', toSide: 'l', label: 'calls' },
];

const ASSIST_NODES: GraphNode[] = [
  {
    id: 'assistapp',
    label: 'Trimble Assist (standalone app)',
    kind: 'section',
    x: 0,
    y: 0,
    w: 624,
    h: 320,
  },
  {
    id: 'shell',
    label: 'Shell environment',
    kind: 'block',
    parent: 'assistapp',
    x: 16,
    y: 120,
    w: 224,
  },
  {
    id: 'nx',
    label: 'served with Nx',
    kind: 'external',
    parent: 'assistapp',
    x: 16,
    y: 200,
    w: 224,
  },
  {
    id: 'chatgroup',
    label: 'Chat integration',
    kind: 'group',
    parent: 'assistapp',
    x: 352,
    y: 48,
    w: 256,
    h: 256,
  },
  ...blocks('chatgroup', [
    ['wrapper', 'React wrapper'],
    ['iframesdk', 'iframe SDK'],
    ['chat', 'chat UI library'],
  ]),
];

const ASSIST_EDGES: GraphEdge[] = [
  { from: 'shell', to: 'chatgroup', fromSide: 'r', toSide: 'l', label: 'hosts the chat' },
  { from: 'wrapper', to: 'iframesdk', fromSide: 'b', toSide: 't', label: 'wraps' },
  { from: 'iframesdk', to: 'chat', fromSide: 'b', toSide: 't', label: 'serves' },
];

export const GRAPHS: Record<ViewId, Graph> = {
  overview: { nodes: OVERVIEW_NODES, edges: OVERVIEW_EDGES },
  studio: { nodes: STUDIO_NODES, edges: STUDIO_EDGES },
  assist: { nodes: ASSIST_NODES, edges: ASSIST_EDGES },
};
