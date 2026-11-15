/**
 * Graph layout for the interactive architecture diagram. Top-level boxes come from
 * ARCH_NODES; each box drills down into the graph defined here.
 * Same rule as architecture.ts: generic vocabulary only.
 */
export type Side = 't' | 'r' | 'b' | 'l';

/** Colour family of a node: services, capabilities, loop steps, plain parts, or a
 *  collaborator that lives in another box. */
export type GraphKind = 'service' | 'capability' | 'step' | 'part' | 'external';

export interface GraphNode {
  id: string;
  label: string;
  kind: GraphKind;
  x: number;
  y: number;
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

const GAP = 205;

/** Edges between the five top-level boxes, by box id. */
export const TOP_EDGES: GraphEdge[] = [
  { from: 'build', to: 'harness', fromSide: 'r', toSide: 'l' },
  { from: 'harness', to: 'run', fromSide: 'r', toSide: 'l' },
  { from: 'run', to: 'integrate', fromSide: 'r', toSide: 'l' },
  { from: 'integrate', to: 'operate', fromSide: 'r', toSide: 'l' },
  {
    from: 'integrate',
    to: 'harness',
    fromSide: 't',
    toSide: 't',
    label: 'MCP servers and knowledge',
    dashed: true,
  },
  { from: 'operate', to: 'build', fromSide: 'b', toSide: 'b', label: 'feeds back', dashed: true },
  { from: 'operate', to: 'harness', fromSide: 'b', toSide: 'b', dashed: true },
];

export const topPosition = (index: number) => ({ x: index * GAP, y: 0 });

// TODO(drill-down): add an "under the hood" note per box and per child here once written.
export const GRAPHS: Record<string, Graph> = {
  build: {
    nodes: [
      { id: 'instructions', label: 'instructions', kind: 'part', x: 0, y: 0 },
      { id: 'sharing', label: 'sharing', kind: 'part', x: 260, y: 0 },
    ],
    edges: [],
  },
  harness: {
    nodes: [
      { id: 'model', label: 'model service', kind: 'service', x: 0, y: 0 },
      { id: 'tool', label: 'tool service (connectors)', kind: 'service', x: 0, y: 90 },
      { id: 'knowledge', label: 'knowledge service', kind: 'service', x: 0, y: 180 },
      { id: 'skills', label: 'skills', kind: 'capability', x: 320, y: 40 },
      { id: 'subagents', label: 'sub-agents', kind: 'capability', x: 320, y: 130 },
    ],
    edges: [],
  },
  run: {
    nodes: [
      { id: 'model', label: 'model service', kind: 'external', x: 0, y: 0 },
      { id: 'tool', label: 'tool service', kind: 'external', x: 0, y: 110 },
      { id: 'knowledge', label: 'knowledge service', kind: 'external', x: 0, y: 220 },
      { id: 'agent', label: 'agent service', kind: 'service', x: 280, y: 110 },
      { id: 'reason', label: 'reason', kind: 'step', x: 580, y: 20 },
      { id: 'tools', label: 'call tools', kind: 'step', x: 840, y: 20 },
      { id: 'read', label: 'read knowledge', kind: 'step', x: 840, y: 200 },
      { id: 'check', label: 'check results', kind: 'step', x: 580, y: 200 },
    ],
    edges: [
      { from: 'agent', to: 'model', fromSide: 'l', toSide: 'r' },
      { from: 'agent', to: 'tool', fromSide: 'l', toSide: 'r' },
      { from: 'agent', to: 'knowledge', fromSide: 'l', toSide: 'r' },
      { from: 'agent', to: 'reason', fromSide: 'r', toSide: 'l', label: 'runs the loop' },
      { from: 'reason', to: 'tools', fromSide: 'r', toSide: 'l' },
      { from: 'tools', to: 'read', fromSide: 'b', toSide: 't' },
      { from: 'read', to: 'check', fromSide: 'l', toSide: 'r' },
      {
        from: 'check',
        to: 'reason',
        fromSide: 't',
        toSide: 'b',
        label: 'repeat until done',
        dashed: true,
      },
    ],
  },
  integrate: {
    nodes: [
      { id: 'assist', label: 'Trimble Assist (embedded or standalone)', kind: 'part', x: 0, y: 0 },
      { id: 'sdk', label: 'SDK', kind: 'part', x: -140, y: 150 },
      { id: 'ui', label: 'UI components (Storybook)', kind: 'part', x: 140, y: 150 },
      { id: 'mcp', label: 'MCP servers and apps', kind: 'capability', x: 560, y: 0 },
      { id: 'data', label: 'knowledge data', kind: 'capability', x: 560, y: 150 },
      { id: 'tool', label: 'tool service', kind: 'external', x: 860, y: 0 },
      { id: 'knowledge', label: 'knowledge service', kind: 'external', x: 860, y: 150 },
    ],
    edges: [
      {
        from: 'assist',
        to: 'sdk',
        fromSide: 'b',
        toSide: 't',
        label: 'to go further',
        dashed: true,
      },
      { from: 'assist', to: 'ui', fromSide: 'b', toSide: 't', dashed: true },
      { from: 'mcp', to: 'tool', fromSide: 'r', toSide: 'l', label: 'integrators ship' },
      { from: 'data', to: 'knowledge', fromSide: 'r', toSide: 'l' },
    ],
  },
  operate: {
    nodes: [
      { id: 'datasets', label: 'datasets', kind: 'step', x: 0, y: 0 },
      { id: 'cases', label: 'test cases', kind: 'step', x: 240, y: 0 },
      { id: 'response', label: 'agent response', kind: 'step', x: 480, y: 0 },
      { id: 'threshold', label: 'threshold', kind: 'step', x: 720, y: 0 },
      { id: 'result', label: 'pass or fail', kind: 'step', x: 960, y: 0 },
      { id: 'dashboards', label: 'dashboards', kind: 'part', x: 0, y: 230 },
      { id: 'usage', label: 'usage', kind: 'capability', x: 280, y: 150 },
      { id: 'cost', label: 'cost', kind: 'capability', x: 280, y: 206 },
      { id: 'operations', label: 'operations', kind: 'capability', x: 280, y: 262 },
      { id: 'feedback', label: 'feedback', kind: 'capability', x: 280, y: 318 },
      { id: 'errors', label: 'errors', kind: 'capability', x: 280, y: 374 },
    ],
    edges: [
      { from: 'datasets', to: 'cases', fromSide: 'r', toSide: 'l' },
      { from: 'cases', to: 'response', fromSide: 'r', toSide: 'l' },
      { from: 'response', to: 'threshold', fromSide: 'r', toSide: 'l' },
      { from: 'threshold', to: 'result', fromSide: 'r', toSide: 'l' },
      ...['usage', 'cost', 'operations', 'feedback', 'errors'].map((to): GraphEdge => ({
        from: 'dashboards',
        to,
        fromSide: 'r',
        toSide: 'l',
      })),
    ],
  },
};
