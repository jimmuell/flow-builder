Flow Builder Application
Overview
This is a visual flow builder application that enables users to create interactive multi-step forms and workflows with conditional logic. Built with React and Express, it provides a drag-and-drop canvas interface for designing form flows, managing node configurations, and previewing the end-user experience. The application is designed for creating consultation intake forms, surveys, and other conditional form-based workflows.

User Preferences
Preferred communication style: Simple, everyday language.

Recent Updates (October 31, 2025)
Completion Node Formatting (Latest)
Enhanced Completion Node Fields: Added five new optional fields to completion nodes:
disclaimerTitle: Cyan-colored title for legal/important notices
disclaimerText: Long-form disclaimer content displayed in a light cyan box
additionalPrompt: Optional question prompting users for more details
textareaPlaceholder: Custom placeholder text for additional details input
buttonText: Customizable submit button text (default: "Submit Request")
FlowPreview Rendering: Completion nodes now display with proper formatting:
Large centered heading (text-3xl font-bold) from Question field
Description text (text-lg) displayed below heading
Optional disclaimer section with cyan background (bg-cyan-50/bg-cyan-950/30), rounded corners, and padding
Disclaimer title in cyan color (text-cyan-600/text-cyan-400)
Optional additional prompt with large textarea (6 rows)
Green submit button (bg-green-500) with custom text
NodeEditor Integration: All completion node fields are editable in the NodeEditor slide-out panel with appropriate labels and placeholders
Data Flow: Completion node data properly serialized/deserialized through FlowCanvas and passed to FlowPreview via buildPreviewSteps
Node Type Labels
Canvas Display: Each node on the canvas now displays its type label (e.g., "Yes/No", "Multiple Choice", "Email") below the node title for better visual identification
NodeEditor Header: The NodeEditor slide-out panel shows the node type below "Edit Node" in the header, providing context when editing
Type Label Map: Exported nodeTypeLabels map in FlowNode.tsx provides human-readable labels for all 9 node types, shared across components
Completion/End Node Deletion: Fixed bug preventing deletion of completion and end nodes - these nodes are now properly deletable while start nodes remain protected
Node and Edge Deletion Features
Start Node Protection: Start nodes are now immutable - they cannot be edited, deleted, or dragged. The NodeEditor displays a read-only information panel for start nodes explaining their special status.
Node Deletion from Editor: All non-start nodes now have a delete button in the NodeEditor slide-out panel with confirmation dialog before deletion. Deleting a node also removes all connected edges.
Visual Edge Deletion: Implemented custom DeletableEdge component that renders a white circle with X icon in the middle of connection lines. The button turns red on hover and deletes the edge when clicked.
Edge Rehydration Safety: Edge loading guards against undefined data to support legacy flows without crashes.
FlowPreview Enhancements
Complete Node Type Coverage: FlowPreview now correctly renders all 9 node types:
start - Introduction screen
yesNo - Yes/No radio button question
multipleChoice - Multiple choice radio button question
text - Large textarea for text input
email - Email input field
date - Date picker input
form - Dynamic form with custom fields
end - Completion/thank you screen
completion - Alternative completion screen
Dashboard Improvements
Table Row Actions: Added dropdown menu to table rows in "My workspace" section with Edit, Duplicate, and Delete options
Delete Confirmation: All delete operations (flows, nodes) now show confirmation dialogs with clear warnings about cascade deletions
System Architecture
Frontend Architecture
Framework & Build System

React 18 with TypeScript for type-safe component development
Vite as the build tool and development server, providing fast HMR and optimized production builds
Wouter for lightweight client-side routing (Dashboard and FlowCanvas pages)
React Flow for the visual node-based canvas editor, enabling drag-and-drop workflow creation
UI Component System

Shadcn/ui components built on Radix UI primitives for accessible, customizable UI elements
Tailwind CSS for utility-first styling with custom design tokens
Design system follows Linear/Notion-inspired patterns emphasizing clarity and spatial efficiency (documented in design_guidelines.md)
Inter font family for typography with defined weight and size hierarchies
State Management

Zustand for global flow state management (useFlowStore in client/src/lib/flowStore.ts)
Stores current flow ID, title, nodes, edges, and unsaved changes tracking
TanStack Query (React Query) for server state management, caching, and API mutations
Custom query client with optimistic updates and error handling
Component Architecture

Modular component structure with clear separation:
Pages: Dashboard (flow listing) and FlowCanvas (visual editor)
Feature Components: FlowNode, NodeEditor, ConditionEditor, FlowPreview, NodePalette
UI Components: Reusable Shadcn components in client/src/components/ui/
Example Components: Documentation examples in client/src/components/examples/
Backend Architecture
Server Framework

Express.js with TypeScript for the REST API
Middleware stack includes JSON parsing with raw body verification and request logging
Custom logging utility tracks API requests with duration, status codes, and response previews
API Design

RESTful endpoints for flows and submissions:
GET/POST /api/flows - List and create flows
GET/PATCH/DELETE /api/flows/:id - Individual flow operations
GET/POST /api/submissions - Manage form submissions
Request validation using Zod schemas derived from Drizzle models
Consistent error handling with appropriate HTTP status codes
Development Environment

Hot module replacement via Vite middleware in development
Separate production build process using esbuild for server bundling
Environment-specific configuration with NODE_ENV checks
Data Storage
Database

PostgreSQL via Neon Database serverless driver
Drizzle ORM for type-safe database queries and schema management
WebSocket-based connection pooling for serverless environments
Schema Design

flows table: Stores flow metadata, nodes (JSONB), edges (JSONB), timestamps
submissions table: Tracks form responses with answers (JSONB), completion status, foreign key to flows
UUID primary keys with automatic generation
Cascade delete relationships (deleting a flow removes its submissions)
Data Access Layer

DbStorage class implements IStorage interface for testability
CRUD operations for flows and submissions with proper TypeScript types
Zod validation schemas for inserts and updates, derived from Drizzle schema definitions
External Dependencies
Third-Party UI Libraries

Radix UI - Extensive collection of accessible, unstyled primitives (accordion, dialog, dropdown, popover, etc.)
React Flow - Node-based editor for visual workflow creation with minimap and controls
Lucide React - Icon library for consistent iconography
cmdk - Command menu component for keyboard-driven interactions
Database & Backend Services

@neondatabase/serverless - Neon PostgreSQL serverless driver with WebSocket support
Drizzle ORM - Type-safe ORM with Zod schema integration for validation
drizzle-kit - Database migration tooling (configured for PostgreSQL in drizzle.config.ts)
Developer Tools

@replit/vite-plugin-runtime-error-modal - Development error overlay
@replit/vite-plugin-cartographer & @replit/vite-plugin-dev-banner - Replit-specific development enhancements
Styling & Utilities

class-variance-authority - Type-safe variant-based component styling
tailwind-merge & clsx - Utility for merging Tailwind classes
date-fns - Date formatting and manipulation (e.g., "5 minutes ago" timestamps)
nanoid - Unique ID generation for runtime identifiers
Form Handling

react-hook-form - Form state management with validation
@hookform/resolvers - Integration between react-hook-form and Zod schemas
embla-carousel-react - Carousel/slider component for multi-step forms