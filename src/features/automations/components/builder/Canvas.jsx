import React, { useState, useCallback, useRef } from 'react';
import { 
  ReactFlow, 
  ReactFlowProvider, 
  addEdge, 
  useNodesState, 
  useEdgesState, 
  Controls, 
  Background, 
  MiniMap 
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import CustomNode from './CustomNode';
import Sidebar from './Sidebar';
import PropertiesPanel from './PropertiesPanel';

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    data: { type: 'trigger', label: 'Contact Added', description: 'When a new contact joins.' },
    position: { x: 250, y: 50 },
  }
];

const initialEdges = [];
const nodeTypes = { custom: CustomNode };

let id = 0;
const getId = () => `dndnode_${id++}`;

function DnDFlow({ onNodeSelect }) {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/reactflow-label');

      if (typeof type === 'undefined' || !type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type: 'custom',
        position,
        data: { type, label, description: 'Configure this step in properties.' },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes],
  );

  const onNodeClick = (event, node) => {
    onNodeSelect(node);
  };

  const onPaneClick = () => {
    onNodeSelect(null); // Deselect when clicking canvas background
  };

  return (
    <div className="dndflow" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="reactflow-wrapper" ref={reactFlowWrapper} style={{ flexGrow: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
          fitViewOptions={{ padding: 2 }}
        >
          <Controls />
          <MiniMap />
          <Background color="#aaa" gap={16} />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function Canvas() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 60px)' }}>
      <Sidebar />
      
      <div style={{ flex: 1, height: '100%' }}>
        <ReactFlowProvider>
          <DnDFlow onNodeSelect={setSelectedNode} />
        </ReactFlowProvider>
      </div>

      {selectedNode && (
        <PropertiesPanel selectedNode={selectedNode} onClose={() => setSelectedNode(null)} />
      )}
    </div>
  );
}
