import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const PORT = 3099;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  const env = { ...process.env };
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (m) {
        env[m[1]] = m[2].trim();
      }
    }
  }
  return env;
}

async function waitForServer(url, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server did not become ready at ${url} within ${timeoutMs}ms`);
}

const sampleRoadmaps = [
  {
    id: "roadmap-react",
    title: "React Mastery Path",
    level: "intermediate",
    learningStyle: "hands-on",
    estimatedWeeks: "6",
    completedCount: 2,
    totalCount: 4,
    currentNodeId: "node-3",
    stages: [
      { id: "stage-1", name: "Foundations", order: 1 },
      { id: "stage-2", name: "Hooks & State", order: 2 },
    ],
    nodes: [
      {
        id: "node-1",
        levelNumber: 1,
        title: "JSX & Components",
        status: "completed",
        type: "lesson",
        estimatedMinutes: 45,
        whatToLearn: ["JSX syntax", "Props"],
      },
      {
        id: "node-2",
        levelNumber: 2,
        title: "Component Composition",
        status: "completed",
        type: "milestone",
        estimatedMinutes: 60,
        whatToLearn: ["Children prop", "Composition patterns"],
      },
      {
        id: "node-3",
        levelNumber: 3,
        title: "Hooks & Effect Lifecycle",
        status: "current",
        type: "lesson",
        estimatedMinutes: 60,
        whatToLearn: ["useState", "useEffect cleanup", "Dependency arrays"],
        practice: "Build a debounced search hook with cleanup.",
      },
      {
        id: "node-4",
        levelNumber: 4,
        title: "State Store Project",
        status: "locked",
        type: "final",
        estimatedMinutes: 90,
        whatToLearn: ["useReducer", "Context"],
      },
    ],
  },
];

const sampleProfile = {
  full_name: "Pranay Dara",
  profession: "software_engineer",
  current_skills: ["Python", "SQL"],
  areas_of_interest: ["Fintech"],
  weekly_hours: 6,
  learning_style: "hands-on",
};

const sampleStats = {
  streak: 5,
  topicsCompleted: 2,
  learningTimeMinutes: 105,
  milestonesReached: 1,
};

test("AI Mentor end-to-end workflow (page, summary card, doubts/practice, quiz card)", async (t) => {
  const env = loadEnvLocal();
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");

  const proc = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    cwd: process.cwd(),
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });

  t.after(() => {
    proc.kill();
  });

  await waitForServer(`${BASE_URL}/dashboard/mentor`);

  await t.test("GET /dashboard/mentor renders successfully", async () => {
    const res = await fetch(`${BASE_URL}/dashboard/mentor`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes("AI Mentor") || html.includes("Loading AI Mentor"));
  });

  await t.test("POST /api/mentor returns hydrated roadmap_summary card", async () => {
    const res = await fetch(`${BASE_URL}/api/mentor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Summarize my React Mastery Path roadmap progress" }],
        roadmaps: sampleRoadmaps,
        stats: sampleStats,
        profile: sampleProfile,
        focusedRoadmapId: "roadmap-react",
      }),
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.modelUsed, "groq:openai/gpt-oss-120b");
    assert.equal(data.cardType, "roadmap_summary");
    assert.equal(data.cardData.roadmapId, "roadmap-react");
    assert.equal(data.cardData.completedLevels, 2);
    assert.equal(data.cardData.totalLevels, 4);
    assert.equal(data.cardData.progressPercent, 50);
  });

  await t.test("POST /api/mentor answers doubts and gives practice questions", async () => {
    const res = await fetch(`${BASE_URL}/api/mentor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content:
              "Explain useEffect cleanup simply and give me 2 practice questions for my current level.",
          },
        ],
        roadmaps: sampleRoadmaps,
        stats: sampleStats,
        profile: sampleProfile,
        focusedRoadmapId: "roadmap-react",
        focusedNodeId: "node-3",
      }),
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.modelUsed, "groq:openai/gpt-oss-120b");
    assert.ok(typeof data.reply === "string" && data.reply.length > 40);
  });

  await t.test("POST /api/mentor returns interactive quiz card when asked to quiz", async () => {
    const res = await fetch(`${BASE_URL}/api/mentor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Quiz me on Level 3 Hooks & Effect Lifecycle" }],
        roadmaps: sampleRoadmaps,
        stats: sampleStats,
        profile: sampleProfile,
        focusedRoadmapId: "roadmap-react",
        focusedNodeId: "node-3",
      }),
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.modelUsed, "groq:openai/gpt-oss-120b");
    assert.equal(data.cardType, "quiz");
    assert.ok(data.cardData?.question);
    assert.ok(Array.isArray(data.cardData?.options) && data.cardData.options.length >= 2);
    assert.ok(
      Number.isInteger(data.cardData?.correctIndex) &&
        data.cardData.correctIndex >= 0 &&
        data.cardData.correctIndex < data.cardData.options.length
    );
    assert.ok(data.cardData?.explanation);
  });

  await t.test("POST /api/mentor validates missing message", async () => {
    const res = await fetch(`${BASE_URL}/api/mentor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [] }),
    });
    assert.equal(res.status, 400);
  });
});
