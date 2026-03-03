import {
  RiChat3Line,
  RiFlowChart,
  RiPieChartLine,
  RiQuillPenLine,
  RiShieldCheckLine,
  RiUserHeartLine,
} from "react-icons/ri";

export const useCases = [
  {
    icon: RiChat3Line,
    title: "Intelligent Chatbots",
    description:
      "Build conversational AI that understands intent, maintains context, and delivers human-like interactions for support, sales, and engagement.",
    tags: ["NLP", "Conversational", "Support"],
  },
  {
    icon: RiFlowChart,
    title: "Process Automation",
    description:
      "Streamline complex workflows with AI agents that handle document processing, data entry, approvals, and multi-system orchestration.",
    tags: ["Workflow", "RPA", "Agents"],
  },
  {
    icon: RiPieChartLine,
    title: "Data Analytics",
    description:
      "Uncover hidden patterns and actionable insights from complex datasets with AI-powered analysis that goes beyond traditional BI.",
    tags: ["Analytics", "Insights", "ML"],
  },
  {
    icon: RiQuillPenLine,
    title: "Content Generation",
    description:
      "Produce marketing copy, technical docs, creative writing, and visual content at scale while maintaining your brand voice.",
    tags: ["GenAI", "Creative", "Scale"],
  },
  {
    icon: RiShieldCheckLine,
    title: "Anomaly Detection",
    description:
      "Identify unusual patterns, fraud attempts, and system anomalies in real-time with models that learn what normal looks like.",
    tags: ["Security", "Monitoring", "Real-time"],
  },
  {
    icon: RiUserHeartLine,
    title: "Personalization Engine",
    description:
      "Deliver adaptive, individualized experiences across your products — from recommendations to dynamic UI that evolves with each user.",
    tags: ["UX", "Recommendations", "Adaptive"],
  },
];
