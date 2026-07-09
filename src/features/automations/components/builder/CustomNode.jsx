import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Mail, Clock, Filter, Tag, Check, UserPlus, Play } from 'lucide-react';
import './CustomNode.css';

const iconMap = {
  trigger: <Play size={16} />,
  email: <Mail size={16} />,
  wait: <Clock size={16} />,
  condition: <Filter size={16} />,
  tag: <Tag size={16} />,
  contact: <UserPlus size={16} />
};

export default function CustomNode({ data, selected }) {
  const isTrigger = data.type === 'trigger';

  return (
    <div className={"custom-node " + (selected ? 'selected' : '') + " " + data.type}>
      
      {!isTrigger && (
        <Handle type="target" position={Position.Top} className="custom-handle" />
      )}
      
      <div className="node-icon-wrapper">
        {iconMap[data.type] || <Check size={16} />}
      </div>
      
      <div className="node-content">
        <div className="node-title">{data.label}</div>
        {data.description && <div className="node-desc">{data.description}</div>}
      </div>

      <Handle type="source" position={Position.Bottom} className="custom-handle" />
      
    </div>
  );
}
