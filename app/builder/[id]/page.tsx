"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FlowDefinition, FlowNode, FormField, Option, Connection } from "@/lib/types"
import { ArrowLeft, Plus, Save, Loader2, Trash2, Eye, Link2, GripVertical, Network } from "lucide-react"
import Link from "next/link"

interface SortableNodeItemProps {
  node: FlowNode
  isSelected: boolean
  onClick: () => void
}

function SortableNodeItem({ node, isSelected, onClick }: SortableNodeItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2 p-3 rounded-lg border transition-colors ${
        isSelected
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing touch-none"
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>
      <button
        onClick={onClick}
        className="flex-1 text-left"
      >
        <div className="font-medium text-sm truncate">{node.question}</div>
        <div className="text-xs text-muted-foreground capitalize">{node.type}</div>
      </button>
    </div>
  )
}

export default function BuilderPage() {
  const params = useParams()
  const router = useRouter()
  const flowId = params.id as string
  const [flow, setFlow] = useState<FlowDefinition | null>(null)
  const [originalFlow, setOriginalFlow] = useState<string | null>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [addNodeType, setAddNodeType] = useState<string>("")

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    loadFlow()
  }, [flowId])

  useEffect(() => {
    if (!flow || !originalFlow) return
    const currentFlow = JSON.stringify(flow)
    setHasUnsavedChanges(currentFlow !== originalFlow)
  }, [flow, originalFlow])

  const loadFlow = async () => {
    try {
      const response = await fetch(`/api/flows/${flowId}`)
      const data = await response.json()
      setFlow(data)
      setOriginalFlow(JSON.stringify(data))
      setHasUnsavedChanges(false)
      if (data.nodes.length > 0) {
        setSelectedNodeId(data.nodes[0].id)
      }
    } catch (error) {
      console.error("Failed to load flow:", error)
    } finally {
      setLoading(false)
    }
  }

  const saveFlow = async () => {
    if (!flow) return

    setSaving(true)
    try {
      await fetch(`/api/flows/${flowId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(flow)
      })
      setOriginalFlow(JSON.stringify(flow))
      setHasUnsavedChanges(false)
    } catch (error) {
      console.error("Failed to save flow:", error)
    } finally {
      setSaving(false)
    }
  }

  const addNode = (type: FlowNode["type"]) => {
    if (!flow) return

    const newNode: FlowNode = {
      id: `node-${Date.now()}`,
      type,
      question: type === "start" ? "Start" : "New Question",
      options: type === "multipleChoice" || type === "yesNo" ? [] : null,
      yesLabel: type === "yesNo" ? "Yes" : null,
      noLabel: type === "yesNo" ? "No" : null,
      position: { x: 0, y: flow.nodes.length * 100 },
      thankYouTitle: type === "completion" || type === "end" ? "Thank You!" : null,
      thankYouMessage: type === "completion" || type === "end" ? "Your response has been received." : null,
      legalDisclaimer: null,
      additionalInfoPrompt: null,
      referencedFlowId: null,
      formTitle: type === "form" ? "Form" : null,
      formDescription: null,
      formFields: type === "form" ? [] : undefined
    }

    setFlow({
      ...flow,
      nodes: [...flow.nodes, newNode]
    })
    setSelectedNodeId(newNode.id)
    setAddNodeType("")
  }

  const updateNode = (nodeId: string, updates: Partial<FlowNode>) => {
    if (!flow) return

    setFlow({
      ...flow,
      nodes: flow.nodes.map(node =>
        node.id === nodeId ? { ...node, ...updates } : node
      )
    })
  }

  const deleteNode = (nodeId: string) => {
    if (!flow) return

    setFlow({
      ...flow,
      nodes: flow.nodes.filter(node => node.id !== nodeId),
      connections: flow.connections.filter(
        conn => conn.sourceNodeId !== nodeId && conn.targetNodeId !== nodeId
      )
    })
    setSelectedNodeId(flow.nodes[0]?.id || null)
  }

  const addFormField = (nodeId: string) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.formFields) return

    const newField: FormField = {
      id: `field-${Date.now()}`,
      type: "text",
      label: "New Field",
      placeholder: "",
      required: false
    }

    updateNode(nodeId, {
      formFields: [...node.formFields, newField]
    })
  }

  const updateFormField = (nodeId: string, fieldId: string, updates: Partial<FormField>) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.formFields) return

    updateNode(nodeId, {
      formFields: node.formFields.map(field =>
        field.id === fieldId ? { ...field, ...updates } : field
      )
    })
  }

  const deleteFormField = (nodeId: string, fieldId: string) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.formFields) return

    updateNode(nodeId, {
      formFields: node.formFields.filter(field => field.id !== fieldId)
    })
  }

  const addOption = (nodeId: string) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.options) return

    const newOption: Option = {
      id: `option-${Date.now()}`,
      label: "New Option"
    }

    updateNode(nodeId, {
      options: [...node.options, newOption]
    })
  }

  const updateOption = (nodeId: string, optionId: string, label: string) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.options) return

    updateNode(nodeId, {
      options: node.options.map(opt =>
        opt.id === optionId ? { ...opt, label } : opt
      )
    })
  }

  const deleteOption = (nodeId: string, optionId: string) => {
    if (!flow) return

    const node = flow.nodes.find(n => n.id === nodeId)
    if (!node || !node.options) return

    updateNode(nodeId, {
      options: node.options.filter(opt => opt.id !== optionId)
    })
  }

  const addConnection = () => {
    if (!flow) return

    const newConnection: Connection = {
      id: `connection-${Date.now()}`,
      sourceNodeId: flow.nodes[0]?.id || "",
      targetNodeId: flow.nodes[1]?.id || "",
      condition: "any"
    }

    setFlow({
      ...flow,
      connections: [...flow.connections, newConnection]
    })
  }

  const updateConnection = (connectionId: string, updates: Partial<Connection>) => {
    if (!flow) return

    setFlow({
      ...flow,
      connections: flow.connections.map(conn =>
        conn.id === connectionId ? { ...conn, ...updates } : conn
      )
    })
  }

  const deleteConnection = (connectionId: string) => {
    if (!flow) return

    setFlow({
      ...flow,
      connections: flow.connections.filter(conn => conn.id !== connectionId)
    })
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!flow || !over || active.id === over.id) return

    const oldIndex = flow.nodes.findIndex(node => node.id === active.id)
    const newIndex = flow.nodes.findIndex(node => node.id === over.id)

    setFlow({
      ...flow,
      nodes: arrayMove(flow.nodes, oldIndex, newIndex)
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!flow) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Flow not found</h1>
          <Button asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    )
  }

  const selectedNode = flow.nodes.find(n => n.id === selectedNodeId)

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b bg-card flex-shrink-0">
        <div className="px-4 py-3 flex items-center justify-between max-w-[2000px] mx-auto">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
            </Button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Input
                  value={flow.name}
                  onChange={(e) => setFlow({ ...flow, name: e.target.value })}
                  className="text-lg font-semibold h-8 px-2 max-w-md"
                  placeholder="Flow name"
                />
                {hasUnsavedChanges && (
                  <span className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 px-2 py-0.5 rounded-full font-medium">
                    Unsaved changes
                  </span>
                )}
              </div>
              <Input
                value={flow.description || ""}
                onChange={(e) => setFlow({ ...flow, description: e.target.value })}
                className="text-sm text-muted-foreground h-7 px-2 mt-1 max-w-md bg-transparent border-transparent hover:border-border focus:border-border"
                placeholder="Flow description"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/canvas/${flowId}`}>
                <Network className="h-4 w-4 mr-2" />
                View Canvas
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/preview/${flowId}`}>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Link>
            </Button>
            <Button size="sm" onClick={saveFlow} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="h-full p-4 max-w-[2000px] mx-auto">
          <div className="grid grid-cols-12 gap-4 h-full">
            {/* Node List */}
            <div className="col-span-3 space-y-4 overflow-y-auto max-h-full">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Nodes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={flow.nodes.map(n => n.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {flow.nodes.map((node) => (
                      <SortableNodeItem
                        key={node.id}
                        node={node}
                        isSelected={selectedNodeId === node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
                
                <div className="pt-2">
                  <Select value={addNodeType} onValueChange={(value) => addNode(value as FlowNode["type"])}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add node..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="form">Form</SelectItem>
                      <SelectItem value="multipleChoice">Multiple Choice</SelectItem>
                      <SelectItem value="yesNo">Yes/No</SelectItem>
                      <SelectItem value="text">Text Input</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="completion">Completion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Node Editor */}
          <div className="col-span-9 overflow-y-auto max-h-full space-y-4">
            {selectedNode ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Edit Node</CardTitle>
                      <p className="text-sm text-muted-foreground capitalize mt-1">{selectedNode.type}</p>
                    </div>
                    {selectedNode.type !== "start" && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => deleteNode(selectedNode.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Node
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Common Fields */}
                  <div className="space-y-2">
                    <Label>Question / Title</Label>
                    <Input
                      value={selectedNode.question}
                      onChange={(e) => updateNode(selectedNode.id, { question: e.target.value })}
                      placeholder="Enter question or title"
                    />
                  </div>

                  {/* Form Fields */}
                  {selectedNode.type === "form" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Form Fields ({selectedNode.formFields?.length || 0})</Label>
                        <Button size="sm" variant="outline" onClick={() => addFormField(selectedNode.id)}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add Field
                        </Button>
                      </div>
                      {selectedNode.formFields && selectedNode.formFields.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="fields-list">
                            <AccordionTrigger className="hover:no-underline py-2">
                              <span className="text-sm text-muted-foreground">
                                Click to show/hide {selectedNode.formFields.length} field{selectedNode.formFields.length !== 1 ? 's' : ''}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <Accordion type="multiple" className="w-full">
                          {selectedNode.formFields.map((field, index) => (
                            <AccordionItem key={field.id} value={field.id}>
                              <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center gap-2 text-sm">
                                  <span className="font-medium">#{index + 1}</span>
                                  <span className="text-muted-foreground truncate">
                                    {field.label || "New Field"} ({field.type})
                                  </span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-3 pt-2">
                                  <div className="flex gap-2">
                                    <div className="flex-1">
                                      <Label className="text-xs">Field Label</Label>
                                      <Input
                                        placeholder="Field label"
                                        value={field.label}
                                        onChange={(e) =>
                                          updateFormField(selectedNode.id, field.id, { label: e.target.value })
                                        }
                                      />
                                    </div>
                                    <div className="w-32">
                                      <Label className="text-xs">Type</Label>
                                      <Select
                                        value={field.type}
                                        onValueChange={(value) =>
                                          updateFormField(selectedNode.id, field.id, {
                                            type: value as FormField["type"]
                                          })
                                        }
                                      >
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="text">Text</SelectItem>
                                          <SelectItem value="email">Email</SelectItem>
                                          <SelectItem value="tel">Phone</SelectItem>
                                          <SelectItem value="number">Number</SelectItem>
                                          <SelectItem value="textarea">Textarea</SelectItem>
                                          <SelectItem value="date">Date</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div>
                                    <Label className="text-xs">Placeholder</Label>
                                    <Input
                                      placeholder="Placeholder text"
                                      value={field.placeholder || ""}
                                      onChange={(e) =>
                                        updateFormField(selectedNode.id, field.id, { placeholder: e.target.value })
                                      }
                                    />
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={field.required}
                                      onChange={(e) =>
                                        updateFormField(selectedNode.id, field.id, { required: e.target.checked })
                                      }
                                      className="rounded"
                                    />
                                    <Label className="text-sm">Required field</Label>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="w-full"
                                    onClick={() => deleteFormField(selectedNode.id, field.id)}
                                  >
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Delete Field
                                  </Button>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                              </Accordion>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No form fields yet. Click "Add Field" to get started.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Multiple Choice Options */}
                  {selectedNode.type === "multipleChoice" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Options ({selectedNode.options?.length || 0})</Label>
                        <Button size="sm" variant="outline" onClick={() => addOption(selectedNode.id)}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add Option
                        </Button>
                      </div>
                      {selectedNode.options && selectedNode.options.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="options-list">
                            <AccordionTrigger className="hover:no-underline py-2">
                              <span className="text-sm text-muted-foreground">
                                Click to show/hide {selectedNode.options.length} option{selectedNode.options.length !== 1 ? 's' : ''}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="space-y-2 pt-2">
                                {selectedNode.options.map((option) => (
                                  <div key={option.id} className="flex gap-2">
                                    <Input
                                      value={option.label}
                                      onChange={(e) => updateOption(selectedNode.id, option.id, e.target.value)}
                                      placeholder="Option label"
                                    />
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => deleteOption(selectedNode.id, option.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No options yet. Click "Add Option" to get started.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Completion Fields */}
                  {(selectedNode.type === "completion" || selectedNode.type === "end") && (
                    <>
                      <div className="space-y-2">
                        <Label>Thank You Title</Label>
                        <Input
                          value={selectedNode.thankYouTitle || ""}
                          onChange={(e) => updateNode(selectedNode.id, { thankYouTitle: e.target.value })}
                          placeholder="Thank You!"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Thank You Message</Label>
                        <Textarea
                          value={selectedNode.thankYouMessage || ""}
                          onChange={(e) => updateNode(selectedNode.id, { thankYouMessage: e.target.value })}
                          placeholder="Your response has been received."
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Legal Disclaimer (optional)</Label>
                        <Textarea
                          value={selectedNode.legalDisclaimer || ""}
                          onChange={(e) => updateNode(selectedNode.id, { legalDisclaimer: e.target.value })}
                          placeholder="Enter legal disclaimer..."
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Additional Info Prompt (optional)</Label>
                        <Input
                          value={selectedNode.additionalInfoPrompt || ""}
                          onChange={(e) => updateNode(selectedNode.id, { additionalInfoPrompt: e.target.value })}
                          placeholder="Would you like to add more details?"
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-16 text-center text-muted-foreground">
                  Select a node to edit
                </CardContent>
              </Card>
            )}

            {/* Connections Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Link2 className="h-4 w-4" />
                    Connections ({flow.connections.length})
                  </CardTitle>
                  <Button size="sm" variant="outline" onClick={addConnection}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {flow.connections.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No connections yet. Add connections to link nodes together.
                  </p>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="connections-list">
                      <AccordionTrigger className="hover:no-underline py-2">
                        <span className="text-sm text-muted-foreground">
                          Click to show/hide {flow.connections.length} connection{flow.connections.length !== 1 ? 's' : ''}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <Accordion type="multiple" className="w-full">
                    {flow.connections.map((connection, index) => {
                      const sourceNode = flow.nodes.find(n => n.id === connection.sourceNodeId)
                      const targetNode = flow.nodes.find(n => n.id === connection.targetNodeId)
                      
                      return (
                        <AccordionItem key={connection.id} value={connection.id}>
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center gap-2 text-sm w-full">
                              <span className="font-medium">#{index + 1}</span>
                              <span className="text-muted-foreground truncate flex-1">
                                {sourceNode?.question || "Unknown"} → {targetNode?.question || "Unknown"}
                              </span>
                              {connection.condition !== "any" && (
                                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                  {sourceNode?.type === "yesNo" 
                                    ? connection.condition.toUpperCase()
                                    : sourceNode?.options?.find(o => o.id === connection.condition)?.label || connection.condition}
                                </span>
                              )}
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-3 pt-2">
                              <div className="space-y-2">
                                <Label className="text-xs">From Node</Label>
                                <Select
                                  value={connection.sourceNodeId}
                                  onValueChange={(value) => updateConnection(connection.id, { sourceNodeId: value })}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {flow.nodes.map((node) => (
                                      <SelectItem key={node.id} value={node.id}>
                                        {node.question} ({node.type})
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-2">
                                <Label className="text-xs">To Node</Label>
                                <Select
                                  value={connection.targetNodeId}
                                  onValueChange={(value) => updateConnection(connection.id, { targetNodeId: value })}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {flow.nodes.map((node) => (
                                      <SelectItem key={node.id} value={node.id}>
                                        {node.question} ({node.type})
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-2">
                                <Label className="text-xs font-semibold">When to Use This Connection</Label>
                                <Select
                                  value={connection.condition}
                                  onValueChange={(value) => updateConnection(connection.id, { condition: value })}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="any">
                                      <div className="flex flex-col items-start">
                                        <span className="font-medium">Any Response</span>
                                        <span className="text-xs text-muted-foreground">Always proceed to target node</span>
                                      </div>
                                    </SelectItem>
                                    {sourceNode?.type === "yesNo" && (
                                      <>
                                        <SelectItem value="yes">
                                          <div className="flex flex-col items-start">
                                            <span className="font-medium">If "Yes" is selected</span>
                                            <span className="text-xs text-muted-foreground">Only when user clicks Yes</span>
                                          </div>
                                        </SelectItem>
                                        <SelectItem value="no">
                                          <div className="flex flex-col items-start">
                                            <span className="font-medium">If "No" is selected</span>
                                            <span className="text-xs text-muted-foreground">Only when user clicks No</span>
                                          </div>
                                        </SelectItem>
                                      </>
                                    )}
                                    {sourceNode?.type === "multipleChoice" && sourceNode.options?.map((option) => (
                                      <SelectItem key={option.id} value={option.id}>
                                        <div className="flex flex-col items-start">
                                          <span className="font-medium">If "{option.label}"</span>
                                          <span className="text-xs text-muted-foreground">Only when this option is selected</span>
                                        </div>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                {sourceNode?.type === "yesNo" || sourceNode?.type === "multipleChoice" ? (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    💡 Create multiple connections from this node to branch based on the user's choice
                                  </p>
                                ) : null}
                              </div>

                              <Button
                                size="sm"
                                variant="destructive"
                                className="w-full"
                                onClick={() => deleteConnection(connection.id)}
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete Connection
                              </Button>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      )
                    })}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
