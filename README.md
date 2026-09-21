# HR Workflow Designer

A fully-featured visual workflow designer for HR processes built with React + React Flow.

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## Architecture

```
src/
├── api/
│   └── mockApi.js          # Mock API layer (GET /automations, POST /simulate)
├── nodes/                  # Custom React Flow node components (5 types)
│   ├── StartNode.jsx
│   ├── TaskNode.jsx
│   ├── ApprovalNode.jsx
│   ├── AutomatedStepNode.jsx
│   └── EndNode.jsx
├── forms/                  # Per-node-type configuration forms
│   ├── StartNodeForm.jsx
│   ├── TaskNodeForm.jsx
│   ├── ApprovalNodeForm.jsx
│   ├── AutomatedStepNodeForm.jsx
│   └── EndNodeForm.jsx
├── panels/
│   ├── NodeSidebar.jsx         # Drag-and-drop palette
│   ├── NodePropertiesPanel.jsx # Right-side config panel (dynamic per type)
│   └── SandboxPanel.jsx        # Workflow test/simulation modal
├── App.jsx                 # Root layout, React Flow canvas, state management
└── index.css               # All styles (dark industrial theme)
```

## Features Implemented

### ✅ Workflow Canvas
- Drag nodes from sidebar onto canvas
- Connect nodes with animated edges
- Click a node to open its config form
- Delete selected node (Delete key or trash button)
- Export JSON, Clear canvas
- MiniMap, zoom/pan controls

### ✅ All 5 Node Types
| Node | Color | Purpose |
|------|-------|---------|
| Start | Green | Workflow entry point with optional metadata |
| Task | Indigo | Human task with assignee, due date, custom fields |
| Approval | Amber | Approval step with role picker and auto-approve threshold |
| Automated Step | Purple | System action with dynamic params loaded from mock API |
| End | Red | Completion point with message and summary toggle |

### ✅ Node Configuration Forms
Each node type has a dedicated form with controlled components and live state updates. The AutomatedStepNode form fetches actions from `GET /automations` and dynamically renders param inputs based on the selected action.

### ✅ Mock API Layer (`src/api/mockApi.js`)
- `getAutomations()` → returns 5 mock automation actions with typed params
- `simulateWorkflow(json)` → validates structure (start/end presence, orphan nodes, cycle detection), executes topological sort, returns per-node execution log with timings

### ✅ Workflow Sandbox Panel
- Serialises the current graph to JSON
- Calls `simulateWorkflow` mock API
- Shows validation errors with specific messages
- Step-by-step execution log with node type badge, timing, and detail
- Raw JSON viewer (collapsible)

### ✅ Validation
- Missing Start Node
- Missing End Node
- Multiple Start Nodes
- Nodes with no incoming connection
- Nodes with no outgoing connection
- Cycle detection (DFS)

## Design Decisions
- **No external state library**: React's `useNodesState` / `useEdgesState` from React Flow is sufficient; lifting selected node state to the canvas host keeps things simple
- **Mock API is promise-based**: Mirrors real async API calls so swapping in a real backend requires only changing `src/api/mockApi.js`
- **Forms are fully controlled**: Each form receives `data` + `onChange` — no internal duplication of source-of-truth
- **Topological sort for simulation order**: Guarantees nodes execute in dependency order regardless of visual placement

## Assumptions
- No persistence required (in-memory only)
- No authentication required
- Single workflow per session
- Edges are directed; no bidirectional flows
