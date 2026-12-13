import { trends, type Platform } from "@/data/mock";

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function researchTrends(query = "") {
  await wait(450);
  if (query.toLowerCase().includes("error")) throw new Error("Sample research error");
  return trends.filter(trend => !query || `${trend.topic} ${trend.category} ${trend.tag}`.toLowerCase().includes(query.toLowerCase()));
}

export async function generateDrafts(idea: string): Promise<{ platform: Platform; body: string }[]> {
  await wait(650);
  if (idea.toLowerCase().includes("[error]")) throw new Error("Sample generation error");
  const seed = idea.trim() || "A smarter way to grow your business";
  return [
    { platform: "LinkedIn", body: `A practical thought for founders: ${seed}. The opportunity isn't doing more. It's making the work you already do go further. #SmallBusiness #Growth` },
    { platform: "Instagram", body: `${seed} ✨ Save this for your next planning session. #SmallBusiness #CreatorTips` },
    { platform: "X", body: `${seed}. Keep the idea simple. Make the execution consistent.` },
    { platform: "YouTube Shorts", body: `HOOK (0–3s): ${seed}. VALUE (3–25s): Share one practical tip and a concrete example. CTA (25–30s): Follow for more.` }
  ];
}

export async function generateImage(prompt: string) {
  await wait(500);
  if (prompt.toLowerCase().includes("[error]")) throw new Error("Sample image error");
  return { prompt, style: "PulseFlow editorial", placeholder: true as const };
}
