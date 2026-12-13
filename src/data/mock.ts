export type Platform = "LinkedIn" | "Instagram" | "X" | "YouTube Shorts";
export type Status = "Draft" | "Needs approval" | "Scheduled" | "Posted";

export const trends = [
  { id: "t1", topic: "AI workflows for small teams", tag: "#AIAutomation", growth: "+248%", volume: "18.4K", category: "Technology", summary: "Practical ways to remove repetitive work with accessible AI tools." },
  { id: "t2", topic: "Behind-the-scenes brand building", tag: "#BuildInPublic", growth: "+186%", volume: "12.8K", category: "Creator economy", summary: "Honest process stories and founder-led updates." },
  { id: "t3", topic: "Short-form educational series", tag: "#LearnOnShorts", growth: "+132%", volume: "9.6K", category: "Video", summary: "Bite-sized explainers and repeatable series formats." },
  { id: "t4", topic: "Customer stories that convert", tag: "#CustomerVoices", growth: "+94%", volume: "7.2K", category: "Marketing", summary: "Specific customer outcomes are earning more saves and shares." }
];

export const accounts = [
  { id: "linkedin", name: "LinkedIn", handle: "Brew & Bloom Co.", connected: true },
  { id: "instagram", name: "Instagram", handle: "@brewandbloom", connected: true },
  { id: "x", name: "X", handle: "@brewandbloom", connected: false },
  { id: "youtube", name: "YouTube Shorts", handle: "Brew & Bloom", connected: false }
];

export const seedPosts: { id: string; title: string; platform: Platform; status: Status; date: string; body: string; approved?: boolean }[] = [
  { id: "1", title: "3 AI workflows saving our team time", platform: "LinkedIn", status: "Scheduled", date: "2026-12-14", body: "Small teams don't need more tools. They need better workflows." },
  { id: "2", title: "A peek behind the process", platform: "Instagram", status: "Needs approval", date: "2026-12-16", body: "The best part of building a brand? The messy middle." },
  { id: "3", title: "One tiny change, better content", platform: "X", status: "Draft", date: "2026-12-18", body: "Keep the idea, change the format." },
  { id: "4", title: "Customer wins in 30 seconds", platform: "YouTube Shorts", status: "Posted", date: "2026-12-10", body: "The problem, the small change, and the result." }
];

export const analytics = { reach: "128.4K", engagement: "6.8%", published: "24", followers: "2,840" };

export const automationRules = [
  { id: "bestTime", title: "Best-time suggestions", description: "Recommend audience-active windows", enabled: true },
  { id: "spacing", title: "Queue spacing", description: "Keep at least 4 hours between posts", enabled: true },
  { id: "approval", title: "Approval required", description: "Manual approval before scheduling", enabled: true, locked: true }
] as const;
