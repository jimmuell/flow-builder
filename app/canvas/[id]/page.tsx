"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
  Panel,
  Position,
} from "reactflow"
import "reactflow/dist/style.css"
import dagre from "dagre"
import { FlowDefinition } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

const nodeTypes = {
  start: "input",
  form: "default",
  multipleChoice: "default",
  yesNo: "default",
  completion: "output",
  end: "output",
}

const nodeColors = {
  start: "#10b981",
  form: "#3b82f6",
  multipleChoice: "#8b5cf6",
  yesNo: "#f59e0b",
  completion: "#ef4444",
  end: "#ef4444",
}

// Layout configuration
const dagreGraph = new dagre.graphlib.Graph()
dagreGraph.setDefaultEdgeLabel(() => ({}))

const nodeWidth = 200
const nodeHeight = 100

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = "TB") => {
  const isHorizontal = direction === "LR"
  dagreGraph.setGraph({ rankdir: direction, nodesep: 80, ranksep: 120 })

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  })

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target)
  })

  dagre.layout(dagreGraph)

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id)
    node.targetPosition = isHorizontal ? Position.Left : Position.Top
    node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom

    // Dagre returns the center position, we need to shift it to top-left
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    }

    return node
  })

  return { nodes, edges }
}

export default function CanvasPage() {
  const params = useParams()
  const flowId = params.id as string
  const [flow, setFlow] = useState<FlowDefinition | null>(null)
  const [loading, setLoading] = useState(true)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  useEffect(() => {
    loadFlow()
  }, [flowId])

  const loadFlow = async () => {
    try {
      const response = await fetch(`/api/flows/${flowId}`)
      const data = await response.json()
      setFlow(data)
      convertToReactFlow(data)
    } catch (error) {
      console.error("Failed to load flow:", error)
    } finally {
      setLoading(false)
    }
  }

  const convertToReactFlow = (flowData: FlowDefinition) => {
    // Convert nodes
    const reactFlowNodes: Node[] = flowData.nodes.map((node, index) => ({
      id: node.id,
      type: nodeTypes[node.type as keyof typeof nodeTypes] || "default",
      position: { x: 0, y: 0 }, // Will be set by dagre
      data: {
        label: (
          <div className="px-4 py-2">
            <div className="font-semibold text-sm">{node.question}</div>
            <div className="text-xs text-gray-500 mt-1 capitalize">{node.type}</div>
            {node.options && node.options.length > 0 && (
              <div className="text-xs text-gray-400 mt-1">
                {node.options.length} option(s)
              </div>
            )}
          </div>
        ),
      },
      style: {
        background: nodeColors[node.type as keyof typeof nodeColors] || "#6b7280",
        color: "white",
        border: "2px solid rgba(255, 255, 255, 0.2)",
        borderRadius: "8px",
        padding: 0,
        minWidth: nodeWidth,
        minHeight: nodeHeight,
      },
    }))

    // Convert connections to edges
    const reactFlowEdges: Edge[] = flowData.connections.map((conn) => {
      const sourceNode = flowData.nodes.find(n => n.id === conn.sourceNodeId)
      let label = ""
      
      if (conn.condition !== "any") {
        if (sourceNode?.type === "yesNo") {
          label = conn.condition.toUpperCase()
        } else if (sourceNode?.type === "multipleChoice") {
          const option = sourceNode.options?.find(o => o.id === conn.condition)
          label = option?.label || conn.condition
        }
      }

      return {
        id: conn.id,
        source: conn.sourceNodeId,
        target: conn.targetNodeId,
        label: label || undefined,
        type: "smoothstep",
        animated: conn.condition !== "any",
        style: { stroke: conn.condition !== "any" ? "#8b5cf6" : "#6b7280", strokeWidth: 2 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: conn.condition !== "any" ? "#8b5cf6" : "#6b7280",
        },
        labelStyle: { fill: "#8b5cf6", fontWeight: 700 },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
      }
    })

    // Apply dagre layout
    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      reactFlowNodes,
      reactFlowEdges
    )

    setNodes(layoutedNodes)
    setEdges(layoutedEdges)
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!flow) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Flow not found</h1>
          <Button asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const flowNode = flow.nodes.find(n => n.id === node.id)
            return flowNode ? nodeColors[flowNode.type as keyof typeof nodeColors] || "#6b7280" : "#6b7280"
          }}
        />
        <Panel position="top-left" className="bg-background border rounded-lg shadow-lg p-2">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/builder/${flowId}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Builder
              </Link>
            </Button>
            <div className="border-l h-8 mx-2" />
            <div>
              <div className="font-semibold text-sm">{flow.name}</div>
              <div className="text-xs text-muted-foreground">
                {flow.nodes.length} nodes, {flow.connections.length} connections
              </div>
            </div>
          </div>
        </Panel>
        <Panel position="top-right" className="bg-background border rounded-lg shadow-lg p-3">
          <div className="text-xs space-y-1">
            <div className="font-semibold mb-2">Node Types</div>
            {Object.entries(nodeColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded"
                  style={{ background: color }}
                />
                <span className="capitalize">{type}</span>
              </div>
            ))}
          </div>
        </Panel>
      </ReactFlow>
    </div>
  )
}
