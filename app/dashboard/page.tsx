"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Copy, Trash2, Play, Loader2 } from "lucide-react"

interface Flow {
  id: string
  name: string
  description: string
  nodes: any[]
  connections: any[]
}

export default function DashboardPage() {
  const [flows, setFlows] = useState<Flow[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedFlow, setSelectedFlow] = useState<Flow | null>(null)
  const [newFlowName, setNewFlowName] = useState("")
  const [newFlowDescription, setNewFlowDescription] = useState("")
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    loadFlows()
  }, [])

  const loadFlows = async () => {
    try {
      const response = await fetch("/api/flows")
      const data = await response.json()
      setFlows(data)
    } catch (error) {
      console.error("Failed to load flows:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateFlow = async () => {
    if (!newFlowName.trim()) return

    setCreating(true)
    try {
      const response = await fetch("/api/flows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newFlowName,
          description: newFlowDescription
        })
      })

      if (response.ok) {
        await loadFlows()
        setShowCreateDialog(false)
        setNewFlowName("")
        setNewFlowDescription("")
      }
    } catch (error) {
      console.error("Failed to create flow:", error)
    } finally {
      setCreating(false)
    }
  }

  const handleDuplicateFlow = async (flowId: string) => {
    try {
      const response = await fetch(`/api/flows/${flowId}/duplicate`, {
        method: "POST"
      })

      if (response.ok) {
        await loadFlows()
      }
    } catch (error) {
      console.error("Failed to duplicate flow:", error)
    }
  }

  const handleDeleteFlow = async () => {
    if (!selectedFlow) return

    setDeleting(true)
    try {
      const response = await fetch(`/api/flows/${selectedFlow.id}`, {
        method: "DELETE"
      })

      if (response.ok) {
        await loadFlows()
        setShowDeleteDialog(false)
        setSelectedFlow(null)
      }
    } catch (error) {
      console.error("Failed to delete flow:", error)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background to-secondary">
      <div className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-[2000px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Flow Dashboard</h1>
            <p className="text-muted-foreground">Create and manage your flows</p>
          </div>
          <Button
            size="lg"
            onClick={() => setShowCreateDialog(true)}
          >
            <Plus className="h-5 w-5 mr-2" />
            New Flow
          </Button>
        </div>

        {flows.length === 0 ? (
          <Card className="text-center py-16">
            <CardHeader>
              <CardTitle className="text-2xl">No flows yet</CardTitle>
              <CardDescription className="text-base">
                Create your first flow to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                size="lg"
                onClick={() => setShowCreateDialog(true)}
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Flow
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flows.map((flow) => (
              <Card key={flow.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="truncate">{flow.name}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {flow.description || "No description"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    <div className="text-sm text-muted-foreground">
                      {flow.nodes.length} nodes • {flow.connections.length} connections
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        asChild
                      >
                        <Link href={`/builder/${flow.id}`}>
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        asChild
                      >
                        <Link href={`/preview/${flow.id}`}>
                          <Play className="h-4 w-4 mr-1" />
                          Preview
                        </Link>
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleDuplicateFlow(flow.id)}
                      >
                        <Copy className="h-4 w-4 mr-1" />
                        Duplicate
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1 text-destructive hover:text-destructive"
                        onClick={() => {
                          setSelectedFlow(flow)
                          setShowDeleteDialog(true)
                        }}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Create Flow Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Flow</DialogTitle>
            <DialogDescription>
              Give your flow a name and description to get started
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Flow Name *</Label>
              <Input
                id="name"
                placeholder="My Flow"
                value={newFlowName}
                onChange={(e) => setNewFlowName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateFlow()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="What is this flow for?"
                value={newFlowDescription}
                onChange={(e) => setNewFlowDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCreateDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateFlow}
              disabled={!newFlowName.trim() || creating}
            >
              {creating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Flow"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Flow</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedFlow?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteFlow}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  )
}
