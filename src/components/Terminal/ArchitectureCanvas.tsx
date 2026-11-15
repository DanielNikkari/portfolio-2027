import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  GRAPH_EDGES,
  GRAPH_NODES,
  type GraphEdge,
  type GraphKind,
  type Side,
} from '../../data/architectureGraph';
import './architecture-canvas.css';

type FlowData = { label: string; kind: GraphKind };
type FlowNode = Node<FlowData, 'arch'>;

const POSITION: Record<Side, Position> = {
  t: Position.Top,
  r: Position.Right,
  b: Position.Bottom,
  l: Position.Left,
};

/** Every side offers an invisible in and out handle, so any edge can use any side. */
function ArchNode({ data }: NodeProps<FlowNode>) {
  return (
    <div className={`arch-node arch-node-${data.kind}`}>
      <div className="arch-node-label">{data.label}</div>
      {(Object.keys(POSITION) as Side[]).flatMap((side) => [
        <Handle key={`${side}-in`} id={`${side}-in`} type="target" position={POSITION[side]} />,
        <Handle key={`${side}-out`} id={`${side}-out`} type="source" position={POSITION[side]} />,
      ])}
    </div>
  );
}

const nodeTypes = { arch: ArchNode };

const toEdge = (e: GraphEdge, i: number): Edge => ({
  id: `${e.from}-${e.to}-${i}`,
  source: e.from,
  target: e.to,
  sourceHandle: `${e.fromSide}-out`,
  targetHandle: `${e.toSide}-in`,
  label: e.label,
  animated: e.dashed,
  style: { stroke: '#8b93a7', strokeDasharray: e.dashed ? '6 4' : undefined },
  markerEnd: { type: MarkerType.ArrowClosed, color: '#8b93a7' },
});

const nodes = GRAPH_NODES.map<FlowNode>((n) => ({
  id: n.id,
  type: 'arch',
  position: { x: n.x, y: n.y },
  parentId: n.parent,
  data: { label: n.label, kind: n.kind },
  ...(n.w && n.h
    ? { style: { width: n.w, height: n.h }, zIndex: n.kind === 'section' ? 0 : 1 }
    : {}),
}));
const edges = GRAPH_EDGES.map(toEdge);

export default function ArchitectureCanvas({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    (document.activeElement as HTMLElement | null)?.blur();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return createPortal(
    // React events bubble through portals; keep clicks away from the terminal behind.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className="arch-overlay"
      role="dialog"
      aria-label="Agent Studio architecture"
      onClick={(e) => e.stopPropagation()}
    >
      <header className="arch-header">
        <button type="button" className="cmd" onClick={onClose}>
          ✕ close
        </button>
        <span className="out-strong">Agent Studio architecture</span>
      </header>
      <div className="arch-body">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          colorMode="dark"
          fitView
          fitViewOptions={{ padding: 0.08 }}
          minZoom={0.2}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Lines} color="#3a3f4b" gap={32} lineWidth={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    </div>,
    document.body,
  );
}
