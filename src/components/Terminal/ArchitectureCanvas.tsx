import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Background,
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
import { ARCH_NODES } from '../../data/architecture';
import {
  GRAPHS,
  TOP_EDGES,
  topPosition,
  type GraphEdge,
  type GraphKind,
  type Side,
} from '../../data/architectureGraph';
import './architecture-canvas.css';

type FlowData = { label: string; kind: GraphKind | 'top'; tags?: string[] };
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
      {data.tags && <div className="arch-node-tags">{data.tags.join(' · ')}</div>}
      {(Object.keys(POSITION) as Side[]).flatMap((side) => [
        <Handle key={`${side}-in`} id={`${side}-in`} type="target" position={POSITION[side]} />,
        <Handle key={`${side}-out`} id={`${side}-out`} type="source" position={POSITION[side]} />,
      ])}
    </div>
  );
}

/** Horizontal squeeze so drill-down graphs fit a screen at a readable zoom. */
const X_SCALE = 0.72;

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

export default function ArchitectureCanvas({ onClose }: { onClose: () => void }) {
  const [boxId, setBoxId] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const box = ARCH_NODES.find((n) => n.id === boxId);
  const selectedLabel = box && GRAPHS[box.id].nodes.find((n) => n.id === selected)?.label;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (boxId) setBoxId(null);
      else onClose();
    };
    window.addEventListener('keydown', onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    (document.activeElement as HTMLElement | null)?.blur();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [boxId, onClose]);

  const { nodes, edges } = useMemo(() => {
    if (!box) {
      return {
        nodes: ARCH_NODES.map<FlowNode>((n, i) => ({
          id: n.id,
          type: 'arch',
          position: topPosition(i),
          data: { label: n.title, kind: 'top', tags: n.tags.slice(0, 3) },
        })),
        edges: TOP_EDGES.map(toEdge),
      };
    }
    const graph = GRAPHS[box.id];
    return {
      nodes: graph.nodes.map<FlowNode>((n) => ({
        id: n.id,
        type: 'arch',
        position: { x: n.x * X_SCALE, y: n.y },
        data: { label: n.label, kind: n.kind },
      })),
      edges: graph.edges.map(toEdge),
    };
  }, [box]);

  const open = (id: string | null) => {
    setBoxId(id);
    setSelected(null);
  };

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
        <button type="button" className="cmd" onClick={() => (box ? open(null) : onClose())}>
          {box ? '← overview' : '✕ close'}
        </button>
        <span className="out-strong">{box ? box.title : 'Agent Studio architecture'}</span>
        {box && (
          <button type="button" className="cmd arch-close" onClick={onClose}>
            ✕
          </button>
        )}
      </header>
      <div className="arch-body">
        <ReactFlow
          key={box?.id ?? 'top'}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          colorMode="dark"
          fitView
          fitViewOptions={{ padding: 0.08, duration: 400 }}
          minZoom={0.2}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
          onNodeClick={(_, node) => (box ? setSelected(node.id) : open(node.id))}
          onPaneClick={() => setSelected(null)}
        >
          <Background color="#3a3f4b" gap={24} />
          <Controls showInteractive={false} />
        </ReactFlow>
        <aside className="arch-panel">
          {box ? (
            <>
              <h3 className="out-heading">{selectedLabel ?? box.title}</h3>
              {selectedLabel && <p className="out-muted">Part of {box.title}</p>}
              <p>{box.description}</p>
              {/* TODO(drill-down): "under the hood" text for the selected part goes here. */}
            </>
          ) : (
            <p className="out-muted">
              Click a box to zoom in. Drag to pan, pinch or scroll to zoom, Esc to close.
            </p>
          )}
        </aside>
      </div>
    </div>,
    document.body,
  );
}
