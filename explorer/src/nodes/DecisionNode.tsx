import { memo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import type { NodeData } from '../types';
import { nodeTone } from './tone';

// The site's inline diagram palette (AGENTS.md): white labels at 5.6:1 or
// better. The old green, amber and red fills put 10px labels at 2.5 to 3.8:1.
const STATUS_BADGE: Record<string, { label: string; color: string }> = {
  ga:                { label: 'GA',              color: '#0b6a0b' },
  preview:           { label: 'Preview',         color: '#8c5e00' },
  'public-preview':  { label: 'Public Preview',  color: '#8c5e00' },
  'private-preview': { label: 'Private Preview', color: '#4b2070' },
  frontier:          { label: 'Frontier',        color: '#4b2070' },
  limited:           { label: 'Limited Access',  color: '#4b2070' },
  experimental:      { label: 'Experimental',    color: '#a52617' },
  unverified:        { label: 'Unverified',      color: '#535c66' },
  deprecated:        { label: 'Deprecated',      color: '#a52617' },
  unstated:          { label: 'GA not stated',   color: '#535c66' },
};

const LIFECYCLE_BADGE: Record<string, { label: string; color: string }> = {
  retiring: { label: 'Retiring', color: '#a52617' },
  retired:  { label: 'Retired',  color: '#a52617' },
};

type DecisionNodeType = Node<NodeData>;

function DecisionNode({ data }: NodeProps<DecisionNodeType>) {
  // Fill, border and text color come from the node's tone in explorer.css, so
  // a theme change restyles the graph without re-rendering it.
  const tone = nodeTone(data);
  const untoned = !tone && data.color
    ? { background: data.color, borderColor: data.color, color: '#ffffff' }
    : undefined;

  const badge = data.status ? STATUS_BADGE[data.status] : null;
  const lifecycleBadge = data.lifecycle ? LIFECYCLE_BADGE[data.lifecycle] : null;
  const isQuestion = data.category === 'question';
  const isStart = data.category === 'start';
  const isOutcome = data.category === 'outcome';

  return (
    <div
      className={`decision-node ${tone ?? ''}`}
      style={{
        borderRadius: isStart || isOutcome ? 20 : isQuestion ? 2 : 8,
        cursor: 'pointer',
        ...untoned,
      }}
      title={data.description ?? data.label}
    >
      <Handle type="target" position={Position.Top} className="decision-node__handle" />
      <div
        className="decision-node__label"
        style={{
          whiteSpace: 'pre-line',
          fontFamily: isQuestion
            ? "'Sora', 'Source Sans 3', sans-serif"
            : "'Source Sans 3', sans-serif",
        }}
      >
        {data.label}
      </div>
      {(badge || lifecycleBadge) && (
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap', marginTop: 4 }}>
          {badge && (
            <span className="decision-node__badge" style={{ background: badge.color }}>
              {badge.label}
            </span>
          )}
          {lifecycleBadge && (
            <span className="decision-node__badge" style={{ background: lifecycleBadge.color }}>
              {lifecycleBadge.label}
            </span>
          )}
        </div>
      )}
      <Handle type="source" position={Position.Bottom} className="decision-node__handle" />
    </div>
  );
}

export default memo(DecisionNode);
