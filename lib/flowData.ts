import { FlowDefinition } from "./types"

/**
 * Test Flow Definition
 * Based on test-flow-ai-prompt-enhanced.md
 */
export const testFlowData: FlowDefinition = {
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
      position: {
        x: -418.232408051309,
        y: -420.2640412178408
      },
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
      position: {
        x: 2.992844907499318,
        y: -431.134287383182
      },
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
        {
          id: "1",
          label: "Green Card through a Spouse or Family Member (\"Family-Based Green Card\")"
        },
        {
          id: "2",
          label: "Make My 2-Year Conditional Green Card Permanent (\"Removal of Conditions \")"
        },
        {
          id: "1761835781131",
          label: "U.S. Citizenship (\"Naturalization\") - Applying to become a U.S. Citizen"
        },
        {
          id: "1761835781681",
          label: "Fiance(e) Visa (\"K-1 visa\")"
        },
        {
          id: "1761835782264",
          label: "Asylum or Protection From Persecution"
        },
        {
          id: "1761835782931",
          label: "Other"
        }
      ],
      position: {
        x: 345.5136886484663,
        y: -467.3885801913887
      }
    },
    {
      id: "73dca73f-a93c-4928-90b2-17800b6f79f9",
      type: "completion",
      question: "Completion",
      options: null,
      yesLabel: null,
      noLabel: null,
      position: {
        x: 726.5146905437311,
        y: -416.60581464742944
      },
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
