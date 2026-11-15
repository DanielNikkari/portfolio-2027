/**
 * Product-level architecture of Agent Studio, shown by the `architecture` command.
 * Keep it to generic vocabulary and terms already on the CV: no endpoints, numbers or
 * customer names.
 */
export interface ArchNode {
  /** Key used by `architecture <id>`. */
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** Extra names accepted by `architecture <alias>`. */
  aliases?: string[];
  /** Flow note drawn under this box in the full diagram. */
  note?: string;
}

// TODO(drill-down): each node gets an "under the hood" section: the key design decision
// and its trade-off (why X over Y). Not visible on the site until it is written.
export const ARCH_NODES: ArchNode[] = [
  {
    id: 'build',
    title: 'Build',
    description:
      "Customers define an agent: its instructions, who it's shared with, and how it should behave.",
    tags: ['instructions', 'sharing'],
    // TODO(drill-down): how the builder UI models an agent (frontend state and sharing).
  },
  {
    id: 'harness',
    title: 'Harness',
    description:
      'Everything the agent can draw on: models, connectors, knowledge libraries, skills and sub-agents.',
    tags: [
      'model service',
      'tool service (connectors)',
      'knowledge service',
      'skills',
      'sub-agents',
    ],
    // TODO(drill-down): why connectors are MCP, and how the services wire into one agent.
  },
  {
    id: 'run',
    title: 'Run',
    description:
      'The agent service runs the agentic loop, wiring together the model, tool and knowledge services: the model reasons, calls tools, reads knowledge, looks at the results, and repeats until the task is done.',
    tags: ['agent service'],
    // TODO(drill-down): how the agentic loop is structured and where it stops.
  },
  {
    id: 'integrate',
    title: 'Integrate',
    description:
      'Teams start with Trimble Assist, embedded in their product or as the standalone app. To go further they build their own experience with the SDK and a Storybook component library. Integrators also ship their own MCP servers, MCP apps and knowledge data into Studio.',
    tags: ['Trimble Assist', 'SDK', 'UI components', 'MCP servers and apps', 'knowledge data'],
    note: '↑ MCP servers and knowledge flow into Harness',
    // TODO(drill-down): why an SDK plus UI components, and the embedding model for Assist.
  },
  {
    id: 'operate',
    title: 'Evaluate and operate',
    aliases: ['evaluate', 'eval'],
    description:
      'Evaluate agents against datasets: each test case checks how the agent responds and whether it clears a threshold. Operate with dashboards for usage, cost, operations, feedback and errors.',
    tags: ['datasets', 'thresholds', 'usage', 'cost', 'feedback', 'errors'],
    note: '↺ results feed back into Build and Harness',
    // TODO(drill-down): how evaluation thresholds are chosen and what operate surfaces next.
  },
];

export function findArchNode(query: string): ArchNode | undefined {
  const q = query.toLowerCase();
  return ARCH_NODES.find((n) => n.id === q || n.aliases?.includes(q));
}
