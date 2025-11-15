import { FlowDefinition } from "./types"
import fs from "fs"
import path from "path"

/**
 * Persistent flow storage using file system
 * Data is saved to .data/flows.json
 */
class FlowStore {
  private flows: Map<string, FlowDefinition> = new Map()
  private nextId = 1
  private dataPath = path.join(process.cwd(), ".data", "flows.json")

  constructor() {
    this.loadFromDisk()
    
    // If no flows exist, initialize with test flow
    if (this.flows.size === 0) {
      this.initializeTestFlow()
    }
  }

  /**
   * Load flows from disk
   */
  private loadFromDisk() {
    try {
      // Create data directory if it doesn't exist
      const dataDir = path.dirname(this.dataPath)
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true })
      }

      // Load flows if file exists
      if (fs.existsSync(this.dataPath)) {
        const data = fs.readFileSync(this.dataPath, "utf-8")
        const parsed = JSON.parse(data)
        
        // Restore flows Map
        this.flows = new Map(Object.entries(parsed.flows))
        this.nextId = parsed.nextId || 1
        
        console.log(`Loaded ${this.flows.size} flows from disk`)
      }
    } catch (error) {
      console.error("Error loading flows from disk:", error)
    }
  }

  /**
   * Save flows to disk
   */
  private saveToDisk() {
    try {
      const data = {
        flows: Object.fromEntries(this.flows),
        nextId: this.nextId
      }
      
      fs.writeFileSync(this.dataPath, JSON.stringify(data, null, 2), "utf-8")
    } catch (error) {
      console.error("Error saving flows to disk:", error)
    }
  }

  /**
   * Initialize with test flow
   */
  private initializeTestFlow() {
    const testFlow: FlowDefinition = {
      name: "test flow",
      description: "Immigration attorney intake flow",
      nodes: [
        {
          id: "998e219e-88d2-4af2-acc1-fe2e6988faaf",
          type: "start",
          question: "Start",
          options: null,
          yesLabel: null,
          noLabel: null,
          position: { x: -418.232408051309, y: -420.2640412178408 },
          thankYouTitle: null,
          thankYouMessage: null,
          legalDisclaimer: null,
          additionalInfoPrompt: null,
          referencedFlowId: null,
          formTitle: null,
          formDescription: null
        },
        {
          id: "28999844-5929-4747-9dcc-a39856b9e1b9",
          type: "form",
          question: "New Question",
          options: null,
          yesLabel: null,
          noLabel: null,
          position: { x: 2.992844907499318, y: -431.134287383182 },
          thankYouTitle: null,
          thankYouMessage: null,
          legalDisclaimer: null,
          additionalInfoPrompt: null,
          referencedFlowId: null,
          formTitle: "Contact Information",
          formDescription: null,
          formFields: [
            {
              id: "1761763412788",
              type: "text",
              label: "Full Name",
              placeholder: "John Doe",
              required: true,
              defaultValue: "Jim Mueller"
            },
            {
              id: "1761763414355",
              type: "email",
              label: "Email Address",
              placeholder: "example@email.com",
              required: true,
              defaultValue: "jimmuell@aol.com"
            }
          ]
        },
        {
          id: "6ae874af-e776-40be-a955-7379ddeeb601",
          type: "multipleChoice",
          question: "Please choose the closest option:",
          options: [
            { id: "1", label: "Green Card through a Spouse or Family Member (\"Family-Based Green Card\")" },
            { id: "2", label: "Make My 2-Year Conditional Green Card Permanent (\"Removal of Conditions \")" },
            { id: "1761835781131", label: "U.S. Citizenship (\"Naturalization\") - Applying to become a U.S. Citizen" },
            { id: "1761835781681", label: "Fiance(e) Visa (\"K-1 visa\")" },
            { id: "1761835782264", label: "Asylum or Protection From Persecution" },
            { id: "1761835782931", label: "Other" }
          ],
          position: { x: 345.5136886484663, y: -467.3885801913887 }
        },
        {
          id: "73dca73f-a93c-4928-90b2-17800b6f79f9",
          type: "completion",
          question: "Completion",
          options: null,
          yesLabel: null,
          noLabel: null,
          position: { x: 726.5146905437311, y: -416.60581464742944 },
          thankYouTitle: "Thank You!",
          thankYouMessage: "We'll match you with an experienced attorney who handles this type of case and they'll be in touch soon.",
          legalDisclaimer: "Legal Disclaimer: The information provided on this website and form does not constitute legal advice. Using this website or completing this form does not create an attorney-client relationship. All information you provide is kept confidential and used to help provide useful pricing information. For advice on your specific immigration situation, please consult a qualified immigration attorney.",
          additionalInfoPrompt: "Would you like to add any more details about your case? This helps the attorney understand your case better.",
          referencedFlowId: null,
          formTitle: null,
          formDescription: null
        }
      ],
      connections: [
        {
          id: "bdbce510-0cc3-449f-ab52-418348158761",
          sourceNodeId: "998e219e-88d2-4af2-acc1-fe2e6988faaf",
          targetNodeId: "28999844-5929-4747-9dcc-a39856b9e1b9",
          condition: "any"
        },
        {
          id: "047576a1-2839-4462-b6db-57a89529b8bd",
          sourceNodeId: "28999844-5929-4747-9dcc-a39856b9e1b9",
          targetNodeId: "6ae874af-e776-40be-a955-7379ddeeb601",
          condition: "any"
        },
        {
          id: "dc72e689-773a-4a16-9bba-ebe450edde47",
          sourceNodeId: "6ae874af-e776-40be-a955-7379ddeeb601",
          targetNodeId: "73dca73f-a93c-4928-90b2-17800b6f79f9",
          condition: "any"
        }
      ]
    }
    
    this.flows.set("test-flow", testFlow)
    this.saveToDisk()
  }

  getAll(): Array<FlowDefinition & { id: string }> {
    return Array.from(this.flows.entries()).map(([id, flow]) => ({
      id,
      ...flow
    }))
  }

  getById(id: string): (FlowDefinition & { id: string }) | null {
    const flow = this.flows.get(id)
    if (!flow) return null
    return { id, ...flow }
  }

  create(flow: Omit<FlowDefinition, 'nodes' | 'connections'>): string {
    const id = `flow-${this.nextId++}-${Date.now()}`
    const newFlow: FlowDefinition = {
      ...flow,
      nodes: [{
        id: `node-${Date.now()}`,
        type: "start",
        question: "Start",
        options: null,
        yesLabel: null,
        noLabel: null,
        position: { x: 250, y: 50 },
        thankYouTitle: null,
        thankYouMessage: null,
        legalDisclaimer: null,
        additionalInfoPrompt: null,
        referencedFlowId: null,
        formTitle: null,
        formDescription: null
      }],
      connections: []
    }
    this.flows.set(id, newFlow)
    this.saveToDisk()
    return id
  }

  update(id: string, flow: FlowDefinition): boolean {
    if (!this.flows.has(id)) return false
    this.flows.set(id, flow)
    this.saveToDisk()
    return true
  }

  delete(id: string): boolean {
    const result = this.flows.delete(id)
    if (result) {
      this.saveToDisk()
    }
    return result
  }

  duplicate(id: string): string | null {
    const flow = this.flows.get(id)
    if (!flow) return null
    
    const newId = `flow-${this.nextId++}-${Date.now()}`
    this.flows.set(newId, {
      ...flow,
      name: `${flow.name} (Copy)`
    })
    this.saveToDisk()
    return newId
  }
}

export const flowStore = new FlowStore()
