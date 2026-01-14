import React, { useState, useCallback } from "react";
import { 
  Handle, 
  Position, 
  ReactFlow, 
  addEdge, 
  MiniMap, 
  Controls, 
  Background, 
  applyNodeChanges, 
  applyEdgeChanges 
} from "@xyflow/react";
import Sidebar from "../../components/Sidebar";
import "@xyflow/react/dist/style.css";
import "../../App.css";
import TopBar from "../../components/TopBar";

// --- CUSTOM NODE COMPONENT ---
const UMLNode = ({ data, id }) => {
  const [label, setLabel] = useState(data.label);

  const onChange = (evt) => {
    setLabel(evt.target.value);
    if (data.onChange) data.onChange(id, evt.target.value);
  };

  const getShapeStyle = () => {
    switch (data.diagramType) {
      case "Class":
        return { borderRadius: "0px", border: "2px solid #1e293b", background: "#fff", minWidth: "140px" };
      case "Use Case":
        return { borderRadius: "50%", border: "2px solid #6366f1", background: "#f5f7ff", width: "130px", height: "70px", display: 'flex', alignItems: 'center', justifyContent: 'center' };
      case "Sequence":
        return { borderRadius: "4px", border: "2px solid #f59e0b", background: "#fffdf5", minHeight: "100px", borderTop: "8px solid #f59e0b" };
      default:
        return { borderRadius: "8px", border: "1px solid #ddd", background: "#fff" };
    }
  };

  return (
    <div style={{ ...getShapeStyle(), padding: "10px", textAlign: "center" }}>
      <Handle type="target" position={Position.Top} style={{ background: '#64748b' }} />
      
      {data.diagramType === "Class" && (
        <div style={{ borderBottom: "1px solid #1e293b", fontSize: "10px", fontWeight: "800", marginBottom: "8px", color: "#64748b" }}>
          CLASS
        </div>
      )}
      
      <textarea
        value={label}
        onChange={onChange}
        style={{
          border: "none",
          background: "transparent",
          textAlign: "center",
          width: "100%",
          resize: "none",
          outline: "none",
          fontSize: "13px",
          fontWeight: "500",
          fontFamily: "inherit",
          color: "#1e293b"
        }}
      />

      <Handle type="source" position={Position.Bottom} style={{ background: '#64748b' }} />
    </div>
  );
};

const nodeTypes = { umlNode: UMLNode };

function UML() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [diagramType, setDiagramType] = useState("Use Case");

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);
  const onConnect = useCallback((params) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: '#6366f1' } }, eds)), []);

  const onNodeLabelChange = (nodeId, newLabel) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, label: newLabel } };
        }
        return node;
      })
    );
  };

  const handleAddNode = () => {
    const id = `${Date.now()}`;
    const newNode = {
      id,
      type: "umlNode",
      data: { 
        label: `New ${diagramType}`, 
        diagramType: diagramType,
        onChange: onNodeLabelChange 
      },
      position: { x: 100, y: 100 },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const handleDelete = () => {
    setNodes((nds) => nds.filter((node) => !node.selected));
    setEdges((eds) => eds.filter((edge) => !edge.selected));
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />

      <div className="mgmt-main-content" style={{ display: "flex", flexDirection: "column" }}>
        <TopBar />
        <div className="uml-toolbar">
            <div>
              <h2 className="mgmt-title" style={{ fontSize: '22px' }}>UML Design Canvas</h2>
              <p style={{ color: "var(--text-muted)", fontSize: '14px' }}>Draft system architecture and relationships.</p>
            </div>
            <div>
                <select className="uml-select" value={diagramType} onChange={(e) => setDiagramType(e.target.value)}>
                    <option value="Use Case">Use Case (Ovals)</option>
                    <option value="Class">Class Diagram (Boxes)</option>
                    <option value="Sequence">Sequence (Lifelines)</option>
                </select>
                <button onClick={handleAddNode} className="btn-uml-add">Add Shape</button>
                <button onClick={handleDelete} className="btn-uml-delete">Delete Selected</button>
            </div>
        </div>

        <div className="uml-canvas-container">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <MiniMap nodeStrokeWidth={3} zoomable pannable />
            <Controls />
            <Background variant="dots" gap={20} size={1} color="#cbd5e1" />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

export default UML;