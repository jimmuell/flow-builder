# Flow App

A modern conversational flow application built with Next.js, TypeScript, and shadcn/ui.

## Features

- 🚀 Multi-step conversational flow
- 📝 Form validation with React Hook Form + Zod
- 🎨 Beautiful UI with shadcn/ui and Tailwind CSS
- ✅ Type-safe with TypeScript
- 📱 Responsive design

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/Users/jameslmueller/Projects/Flow/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── flow/                # Flow screen components
│   │   ├── FlowContainer.tsx    # Main flow state manager
│   │   ├── StartScreen.tsx      # Welcome/start screen
│   │   ├── FormScreen.tsx       # Contact form screen
│   │   └── CompletionScreen.tsx # Thank you screen
│   └── ui/                  # Reusable UI components
│       ├── button.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── card.tsx
│       └── textarea.tsx
├── lib/
│   └── utils.ts             # Utility functions
└── package.json
```

## Flow Structure

The app implements a 4-screen conversational flow:

1. **Start Screen**: Welcome message with a "Get Started" button
2. **Form Screen**: Contact information collection (Full Name + Email)
3. **Multiple Choice Screen**: Immigration case type selection
4. **Completion Screen**: Thank you message with optional additional info textarea

All responses are stored and logged to the console on final submission.

### Response Data Structure

The app uses field IDs as keys to match the flow specification:
- Form fields use IDs: `1761763412788` (Full Name), `1761763414355` (Email)
- Responses are keyed by node IDs for proper data structure
- Timestamps are included for tracking purposes

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI Library**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React

## Development

- Run development server: `npm run dev`
- Build for production: `npm run build`
- Start production server: `npm start`
- Run linter: `npm run lint`

