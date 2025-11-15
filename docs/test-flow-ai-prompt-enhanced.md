# Flow: test flow

## 📋 Flow Metadata

- **Flow ID**: test-flow
- **Version**: 1.0
- **Total Screens**: 4
- **Estimated Completion Time**: 2 minutes
- **Created**: 2025-10-30
- **Last Updated**: 2025-10-30

## 📝 Flow Overview

This document describes a conversational flow with 4 screens and 3 connections designed to collect user contact information and immigration case details, then match them with an experienced attorney.

## 🛠️ Implementation Guidelines for AI Agents

### Tech Stack Requirements
- **Frontend Framework**: React + TypeScript
- **UI Library**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with semantic design tokens
- **State Management**: React hooks (useState, useReducer)
- **Form Handling**: React Hook Form + Zod validation
- **Routing**: Conditional navigation based on user responses

### Key Implementation Concepts
- Use a single component that renders different screens based on current state
- Track user responses in a state object keyed by node ID
- Implement conditional navigation using the connection rules
- Store all responses for final submission
- Maintain navigation history for back button functionality

## 🎨 UI/UX Requirements

### Visual Design
- Use gradient backgrounds (e.g., `bg-gradient-to-br from-background to-secondary`)
- Card-based layout with shadows for depth (`shadow-lg`, `shadow-xl`)
- Consistent spacing using Tailwind scale (p-4, p-6, p-8)
- Icons for visual feedback (lucide-react icons)
- Smooth transitions between screens (`transition-all duration-300`)

### Responsive Design
- Mobile-first approach
- Max width for forms: 500px on desktop
- Max width for completion screens: 800px on desktop
- Touch-friendly buttons (min height: 44px, tap targets 48x48px)
- Responsive grid layouts with `grid-cols-1 md:grid-cols-2`

### Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support (Tab, Enter, Escape)
- Screen reader friendly (semantic HTML)
- High contrast text (WCAG AA compliant)
- Focus indicators visible on all interactive elements
- Proper heading hierarchy (h1, h2, h3)

## 📊 Flow Structure

### Nodes (Screens)

#### 1. 🚀 Start - `998e219e-88d2-4af2-acc1-fe2e6988faaf`

**Type**: Start Screen
**Brand Name**: Flow Application

*Implementation*: 
- Display prominent brand name or logo at top
- Show welcome message in clear, readable font
- Render large, accessible "Start" or "Begin" button
- Use gradient background for visual appeal
- Center content vertically and horizontally

*Example Welcome Message*:
"Let's get started with a few quick questions to help us connect you with the right attorney."

#### 2. 📝 Form - `28999844-5929-4747-9dcc-a39856b9e1b9`

**Type**: Multi-Field Form
**Title**: "Contact Information"

**Fields**:

  1. **Full Name** (`1761763412788`) - `text` *required*
     - Placeholder: "John Doe"
     - Validation: Required field. Min 2 characters, max 200 characters.
     - Error message: "Full Name must be at least 2 characters"
     - Default value: "Jim Mueller" *(for demo/testing only)*
     - Zod schema: `z.string().min(2, "Full Name must be at least 2 characters").max(200)`

  2. **Email Address** (`1761763414355`) - `email` *required*
     - Placeholder: "example@email.com"
     - Validation: Required field. Must be valid email format.
     - Error message: "Please enter a valid email address"
     - Pattern: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
     - Default value: "jimmuell@aol.com" *(for demo/testing only)*
     - Zod schema: `z.string().email("Please enter a valid email address")`

*Implementation*: 
- Use React Hook Form with Zod schema validation
- Show all fields in a vertical stack
- Display asterisk (*) for required fields
- Show inline error messages below each field
- Disable submit button until form is valid
- Add loading state to submit button
- Support Enter key to submit when form is valid

*Example Zod Schema*:
```typescript
const schema = z.object({
  "1761763412788": z.string().min(2, "Full Name must be at least 2 characters").max(200),
  "1761763414355": z.string().email("Please enter a valid email address")
});
```

*Response Data Structure*:
```json
{
  "1761763412788": "Jim Mueller",
  "1761763414355": "jimmuell@aol.com"
}
```

#### 3. ☑️ Multiple Choice - `6ae874af-e776-40be-a955-7379ddeeb601`

**Type**: Multiple Choice Question
**Question**: "Please choose the closest option:"
**Options**:
  1. "Green Card through a Spouse or Family Member ("Family-Based Green Card")" (ID: `1`)
  2. "Make My 2-Year Conditional Green Card Permanent ("Removal of Conditions ")" (ID: `2`)
  3. "U.S. Citizenship ("Naturalization") - Applying to become a U.S. Citizen" (ID: `1761835781131`)
  4. "Fiance(e) Visa ("K-1 visa")" (ID: `1761835781681`)
  5. "Asylum or Protection From Persecution" (ID: `1761835782264`)
  6. "Other" (ID: `1761835782931`)

*Implementation*: 
- Display question prominently
- Render radio buttons OR clickable card components
- Highlight selected option with border/background color
- Add "Continue" or "Next" button after selection
- Support keyboard navigation (arrow keys, Enter)
- Ensure single selection only

*Response Data Structure*:
```json
"6ae874af-e776-40be-a955-7379ddeeb601": "1761835781131"
```

#### 4. ✅ Completion - `73dca73f-a93c-4928-90b2-17800b6f79f9`

**Type**: Completion Screen
**Title**: "Thank You!"
**Message**: "We'll match you with an experienced attorney who handles this type of case and they'll be in touch soon."
**Legal Disclaimer**: "Legal Disclaimer: The information provided on this website and form does not constitute legal advice. Using this website or completing this form does not create an attorney-client relationship. All information you provide is kept confidential and used to help provide useful pricing information. For advice on your specific immigration situation, please consult a qualified immigration attorney."
**Additional Info Prompt**: "Would you like to add any more details about your case? This helps the attorney understand your case better."

*Implementation*: 
- Display success icon (checkmark) at top
- Show thank you title in large font
- Display thank you message below title
- Include optional textarea for additional info
- Textarea should be clearly optional (not required)
- Show legal disclaimer in small, muted text at bottom
- Add "Submit" or "Finish" button to finalize
- Show loading state during final submission
- After submission, show confirmation dialog (not browser alert)
- Consider confetti animation for celebration

*Response Data Structure*:
```json
{
  "additionalInfo": "Optional user-provided text"
}
```

### 🔗 Conditional Logic (Connections)

#### Connection Conditions Explained
- **"any"**: Proceed to next screen on any user action (button click, form submit) - bypass condition
- **"yes"**: Only proceed if user selects "Yes" option
- **"no"**: Only proceed if user selects "No" option
- **"option_value"**: Proceed if specific multiple-choice option is selected

#### Connections List
1. **From**: Start (`998e219e-88d2-4af2-acc1-fe2e6988faaf`)
   **To**: Contact Information Form (`28999844-5929-4747-9dcc-a39856b9e1b9`)
   **Condition**: any
   **Description**: Proceed automatically on any user action

2. **From**: Contact Information Form (`28999844-5929-4747-9dcc-a39856b9e1b9`)
   **To**: Multiple Choice Question (`6ae874af-e776-40be-a955-7379ddeeb601`)
   **Condition**: any
   **Description**: Proceed automatically on any user action

3. **From**: Multiple Choice Question (`6ae874af-e776-40be-a955-7379ddeeb601`)
   **To**: Completion (`73dca73f-a93c-4928-90b2-17800b6f79f9`)
   **Condition**: any
   **Description**: Proceed automatically on any user action


## 🚨 Error Handling

### Form Validation Errors
- Show inline error messages below fields using `<FormMessage>` component
- Use destructive/red color variant for error text
- Prevent form submission until all errors are resolved
- Clear errors when user starts typing/correcting
- Focus on first field with error after failed submission

### Network Errors
- Show retry option on failed submissions using toast notifications
- Display user-friendly error messages (avoid technical jargon)
- Preserve user data in state on errors (don't lose user input)
- Implement exponential backoff for retry attempts
- Add offline detection and queue submissions if offline

### Loading States
- Show loading indicators during submission (spinner in button)
- Disable buttons during processing to prevent double-submission
- Display skeleton loaders for async content
- Use toast for background operations
- Implement timeout for long-running operations (30s max)

## 💡 Implementation Tips (Enhanced)

### 1. State Structure
```typescript
interface FlowState {
  currentNodeId: string;
  responses: Record<string, any>;
  nodeHistory: string[];
  isSubmitting: boolean;
  errors: Record<string, string>;
}
```

### 2. Navigation Function
```typescript
function getNextNode(
  currentNodeId: string,
  userResponse: any,
  connections: ConditionalLogic[]
): string | null {
  // Find connections from current node
  const matches = connections.filter(c => c.sourceNodeId === currentNodeId);
  
  // First try exact condition match
  const exactMatch = matches.find(c => c.condition === userResponse);
  if (exactMatch) return exactMatch.targetNodeId;
  
  // Fall back to "any" condition
  const anyMatch = matches.find(c => c.condition === 'any');
  if (anyMatch) return anyMatch.targetNodeId;
  
  return null; // End of flow
}
```

### 3. Form Validation Schemas
Create Zod schemas for each form node:
```typescript
const schemas: Record<string, z.ZodSchema> = {
  "28999844-5929-4747-9dcc-a39856b9e1b9": z.object({
    "1761763412788": z.string().min(2, "Full Name must be at least 2 characters").max(200),
    "1761763414355": z.string().email("Please enter a valid email address"),
  })
};
```

### 4. Back Navigation
- Maintain `nodeHistory` array in state
- Add "Back" button on all screens except Start screen
- Restore previous responses when going back
- Update history when moving forward
- Clear future history when user changes response after going back

### 5. Progress Indicator
- For linear flows: Show "Step X of Y" at top
- For branching flows: Show percentage completion
- Use progress bar component for visual feedback
- Update progress in real-time as user advances

### 6. Data Persistence
- Option A: Save to backend after each step (real-time persistence)
- Option B: Save to localStorage during flow, submit at end
- Option C: Only submit at completion (simplest)
- Implement auto-save after 5 seconds of inactivity
- Allow users to resume incomplete flows

## 🎨 Branding Configuration

- **App Name**: "Flow Application"
- **Welcome Message**: "Welcome to our flow"
- **Logo**: Path to logo image or component (if applicable)
- **Primary Color**: Use CSS custom property `--primary` from theme
- **Font**: System default or import custom font family
- **Favicon**: Update in `public/favicon.ico`

## 🔌 API Integration

### Submission Endpoint
```typescript
POST /api/flow/submit
Headers: {
  "Content-Type": "application/json"
}
Body: {
  flowId: "test-flow",
  responses: {...},
  timestamp: "ISO-8601 string",
  completedAt: "ISO-8601 string"
}
```

### Expected Response
```json
{
  "success": true,
  "submissionId": "uuid-v4",
  "message": "Thank you for your submission"
}
```

## 📦 Expected Response Data Structure

The `responses` object should map node IDs to their respective response data:

```json
{
  "998e219e-88d2-4af2-acc1-fe2e6988faaf": { 
    "started": true, 
    "timestamp": "2025-10-30T12:00:00.000Z" 
  },
  "28999844-5929-4747-9dcc-a39856b9e1b9": {
    "1761763412788": "Jim Mueller",
    "1761763414355": "jimmuell@aol.com"
  },
  "6ae874af-e776-40be-a955-7379ddeeb601": "1761835781131",
  "73dca73f-a93c-4928-90b2-17800b6f79f9": { 
    "additionalInfo": "User wants to apply for citizenship next year" 
  }
}
```

## 🧪 Testing Requirements

### Unit Tests
- Form validation logic for each schema
- Navigation function with various conditions
- State management reducers/hooks
- Helper functions and utilities

### Integration Tests
- Complete flow navigation from start to end
- API submission with mock server
- Error handling for network failures
- Back navigation and state restoration
- Form validation with user interactions

### Accessibility Tests
- Keyboard navigation through entire flow
- Screen reader compatibility (test with NVDA/JAWS)
- Color contrast ratios (use axe DevTools)
- Focus management and visible focus indicators

## ⚡ Performance Requirements

- **Initial Load**: < 3 seconds on 3G connection
- **Screen Transitions**: < 300ms animation duration
- **Form Submission**: < 2 seconds response time
- **Bundle Size**: < 500KB gzipped
- **Lazy Load**: Images and non-critical assets
- **Code Splitting**: Split by route if multiple flows
- **Minimize Re-renders**: Use React.memo for static components

## 📊 Analytics Events

Track these events for flow analytics:

```typescript
// Flow started
analytics.track('flow_started', { flowId: 'test-flow' });

// Screen viewed
analytics.track('screen_viewed', { nodeId: string, nodeType: string });

// Form submitted (each step)
analytics.track('form_submitted', { nodeId: string, timeTaken: number });

// Errors encountered
analytics.track('error_occurred', { nodeId: string, errorType: string });

// Flow completed
analytics.track('flow_completed', { 
  flowId: string, 
  totalTime: number,
  screensViewed: number 
});

// Flow abandoned
analytics.track('flow_abandoned', { 
  flowId: string, 
  lastNodeId: string,
  progressPercent: number 
});
```

## 🎯 Default Values Usage

**Important**: The `defaultValue` fields in formFields are for:
- Demo/testing purposes during development
- Pre-filling known user data in production
- Development environment convenience

**Production behavior**: In production, leave fields empty unless user data is already known from previous sessions or authentication.

---

## 📦 Full JSON Export

```json
{
  "name": "test flow",
  "description": "",
  "nodes": [
    {
      "id": "998e219e-88d2-4af2-acc1-fe2e6988faaf",
      "type": "start",
      "question": "Start",
      "options": null,
      "yesLabel": null,
      "noLabel": null,
      "position": {
        "x": -418.232408051309,
        "y": -420.2640412178408
      },
      "thankYouTitle": null,
      "thankYouMessage": null,
      "legalDisclaimer": null,
      "additionalInfoPrompt": null,
      "referencedFlowId": null,
      "formTitle": null,
      "formDescription": null
    },
    {
      "id": "28999844-5929-4747-9dcc-a39856b9e1b9",
      "type": "form",
      "question": "New Question",
      "options": null,
      "yesLabel": null,
      "noLabel": null,
      "position": {
        "x": 2.992844907499318,
        "y": -431.134287383182
      },
      "thankYouTitle": null,
      "thankYouMessage": null,
      "legalDisclaimer": null,
      "additionalInfoPrompt": null,
      "referencedFlowId": null,
      "formTitle": "Contact Information",
      "formDescription": null,
      "formFields": [
        {
          "id": "1761763412788",
          "type": "text",
          "label": "Full Name",
          "placeholder": "John Doe",
          "required": true,
          "defaultValue": "Jim Mueller"
        },
        {
          "id": "1761763414355",
          "type": "email",
          "label": "Email Address",
          "placeholder": "example@email.com",
          "required": true,
          "defaultValue": "jimmuell@aol.com"
        }
      ]
    },
    {
      "id": "73dca73f-a93c-4928-90b2-17800b6f79f9",
      "type": "completion",
      "question": "Completion",
      "options": null,
      "yesLabel": null,
      "noLabel": null,
      "position": {
        "x": 726.5146905437311,
        "y": -416.60581464742944
      },
      "thankYouTitle": "Thank You!",
      "thankYouMessage": "We'll match you with an experienced attorney who handles this type of case and they'll be in touch soon.",
      "legalDisclaimer": "Legal Disclaimer: The information provided on this website and form does not constitute legal advice. Using this website or completing this form does not create an attorney-client relationship. All information you provide is kept confidential and used to help provide useful pricing information. For advice on your specific immigration situation, please consult a qualified immigration attorney.",
      "additionalInfoPrompt": "Would you like to add any more details about your case? This helps the attorney understand your case better.",
      "referencedFlowId": null,
      "formTitle": null,
      "formDescription": null
    },
    {
      "id": "6ae874af-e776-40be-a955-7379ddeeb601",
      "type": "multiple-choice",
      "question": "Please choose the closest option:",
      "options": [
        {
          "id": "1",
          "label": "Green Card through a Spouse or Family Member (\"Family-Based Green Card\")"
        },
        {
          "id": "2",
          "label": "Make My 2-Year Conditional Green Card Permanent (\"Removal of Conditions \")"
        },
        {
          "id": "1761835781131",
          "label": "U.S. Citizenship (\"Naturalization\") - Applying to become a U.S. Citizen"
        },
        {
          "id": "1761835781681",
          "label": "Fiance(e) Visa (\"K-1 visa\")"
        },
        {
          "id": "1761835782264",
          "label": "Asylum or Protection From Persecution"
        },
        {
          "id": "1761835782931",
          "label": "Other"
        }
      ],
      "position": {
        "x": 345.5136886484663,
        "y": -467.3885801913887
      }
    }
  ],
  "connections": [
    {
      "id": "bdbce510-0cc3-449f-ab52-418348158761",
      "sourceNodeId": "998e219e-88d2-4af2-acc1-fe2e6988faaf",
      "targetNodeId": "28999844-5929-4747-9dcc-a39856b9e1b9",
      "condition": "any"
    },
    {
      "id": "047576a1-2839-4462-b6db-57a89529b8bd",
      "sourceNodeId": "28999844-5929-4747-9dcc-a39856b9e1b9",
      "targetNodeId": "6ae874af-e776-40be-a955-7379ddeeb601",
      "condition": "any"
    },
    {
      "id": "dc72e689-773a-4a16-9bba-ebe450edde47",
      "sourceNodeId": "6ae874af-e776-40be-a955-7379ddeeb601",
      "targetNodeId": "73dca73f-a93c-4928-90b2-17800b6f79f9",
      "condition": "any"
    }
  ]
}
```

---

## 📋 Implementation Checklist

Use this checklist to ensure complete implementation:

- [ ] Flow metadata included (ID, version, dates)
- [ ] All node types implemented (Start, Form, Multiple Choice, Completion)
- [ ] Form validation with Zod schemas
- [ ] Error messages displayed inline
- [ ] Loading states on all async operations
- [ ] Accessibility features (ARIA labels, keyboard nav)
- [ ] Responsive design (mobile-first)
- [ ] Gradient backgrounds and card layouts
- [ ] Icons for visual feedback
- [ ] Smooth transitions between screens
- [ ] Conditional navigation logic implemented
- [ ] State management for responses and history
- [ ] API integration ready
- [ ] Confirmation dialog (not browser alert)
- [ ] Legal disclaimer displayed
- [ ] Analytics events tracked
- [ ] Error handling for network failures
- [ ] Data persistence strategy implemented
- [ ] Progress indicator (if applicable)
- [ ] Back navigation support
- [ ] TypeScript types defined

