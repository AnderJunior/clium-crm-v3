import { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { WorkflowNode, WorkflowNodeData, NodeType } from './WorkflowNode';
import { NodeTemplate } from './WorkflowSidebar';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Connection {
  id: string;
  from: string;
  to: string;
}

interface WorkflowCanvasProps {
  nodes: WorkflowNodeData[];
  connections: Connection[];
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  onAddNode: (node: WorkflowNodeData) => void;
  onUpdateNode: (node: WorkflowNodeData) => void;
  onDeleteNode: (id: string) => void;
  onEditNode: (node: WorkflowNodeData) => void;
}

export function WorkflowCanvas({
  nodes,
  connections,
  selectedNodeId,
  onSelectNode,
  onAddNode,
  onUpdateNode,
  onDeleteNode,
  onEditNode,
}: WorkflowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const templateData = e.dataTransfer.getData('application/workflow-template');
    const nodeData = e.dataTransfer.getData('application/workflow-node');
    
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - pan.x) / zoom - 128; // Center the node
    const y = (e.clientY - rect.top - pan.y) / zoom - 50;

    if (templateData) {
      const template: NodeTemplate = JSON.parse(templateData);
      const newNode: WorkflowNodeData = {
        id: `node-${Date.now()}`,
        type: template.type,
        title: template.title,
        description: template.description,
        position: { x, y },
      };
      onAddNode(newNode);
    } else if (nodeData) {
      const node: WorkflowNodeData = JSON.parse(nodeData);
      onUpdateNode({
        ...node,
        position: { x, y },
      });
    }
  };

  const handleNodeDragStart = (e: React.DragEvent, node: WorkflowNodeData) => {
    e.dataTransfer.setData('application/workflow-node', JSON.stringify(node));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
      onSelectNode(null);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoomIn = () => setZoom(z => Math.min(z + 0.1, 2));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.1, 0.5));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Calculate connection lines
  const renderConnections = () => {
    return connections.map(conn => {
      const fromNode = nodes.find(n => n.id === conn.from);
      const toNode = nodes.find(n => n.id === conn.to);
      
      if (!fromNode || !toNode) return null;

      const fromX = fromNode.position.x + 128; // Center of node
      const fromY = fromNode.position.y + 100; // Bottom of node
      const toX = toNode.position.x + 128;
      const toY = toNode.position.y; // Top of node

      const midY = (fromY + toY) / 2;

      return (
        <svg
          key={conn.id}
          className="absolute inset-0 pointer-events-none"
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d={`M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`}
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
          />
        </svg>
      );
    });
  };

  return (
    <div className="flex-1 relative overflow-hidden bg-muted/30">
      {/* Grid background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--border) / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--border) / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      />

      {/* Canvas */}
      <div
        ref={canvasRef}
        className={cn(
          'absolute inset-0',
          isPanning && 'cursor-grabbing'
        )}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleCanvasClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="absolute origin-top-left"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {renderConnections()}
          {nodes.map(node => (
            <WorkflowNode
              key={node.id}
              node={node}
              isSelected={selectedNodeId === node.id}
              onSelect={onSelectNode}
              onDelete={onDeleteNode}
              onEdit={onEditNode}
              onDragStart={handleNodeDragStart}
            />
          ))}
        </div>
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-card border border-border rounded-lg p-1 shadow-lg">
        <Button variant="ghost" size="icon" onClick={handleZoomOut}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <span className="text-sm text-muted-foreground w-12 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <Button variant="ghost" size="icon" onClick={handleZoomIn}>
          <ZoomIn className="w-4 h-4" />
        </Button>
        <div className="w-px h-6 bg-border" />
        <Button variant="ghost" size="icon" onClick={handleReset}>
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              Arraste componentes da barra lateral para começar
            </p>
            <p className="text-sm text-muted-foreground/60">
              Alt + Arrastar para mover o canvas
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export type { Connection };
