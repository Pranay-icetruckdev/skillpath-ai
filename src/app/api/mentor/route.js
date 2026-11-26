import { NextResponse } from "next/server";

const GROQ_MODEL = "openai/gpt-oss-120b";

function buildRoadmapDigest(roadmaps = []) {
  return roadmaps.map((r) => {
    const nodes = Array.isArray(r.nodes) ? r.nodes : [];
    const completedNodes = nodes.filter((n) => n.status === "completed");
    const completedCount =
      nodes.length > 0 ? completedNodes.length : Number(r.completedCount) || 0;
    const totalCount =
      Number(r.totalCount) || (nodes.length > 0 ? nodes.length : 0);
    const progressPercent =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const timeInvestedMinutes =
      completedNodes.length > 0
        ? completedNodes.reduce(
            (sum, n) => sum + (Number(n.estimatedMinutes) || 45),
            0
          )
        : completedCount * 45;
    const currentNode =
      nodes.find((n) => n.status === "current") ||
      nodes.find((n) => n.status !== "completed") ||
      nodes[nodes.length - 1] ||
      null;
    const nextMilestone =
      nodes.find(
        (n) =>
          n.status !== "completed" &&
          (n.type === "milestone" || n.type === "final")
      ) || null;

    return {
      id: r.id,
      title: r.title,
      level: r.level || "beginner",
      learningStyle: r.learningStyle || "mixed",
      estimatedWeeks: r.estimatedWeeks || "4",
      completedLevels: completedCount,
      totalLevels: totalCount,
      progressPercent,
      timeInvestedMinutes,
      currentNodeId: currentNode?.id || r.currentNodeId || null,
      currentLevelTitle: currentNode?.title || "Getting Started",
      nextMilestone: nextMilestone?.title || "Roadmap Completion",
      stages: (r.stages || []).map((s) => ({
        id: s.id,
        name: s.name,
        order: s.order,
      })),
      nodes: nodes.map((n) => ({
        id: n.id,
        levelNumber: n.levelNumber || n.order,
        title: n.title,
        status: n.status,
        type: n.type,
        estimatedMinutes: n.estimatedMinutes,
        whatToLearn: n.whatToLearn || [],
        practice: n.practice || "",
        checklist: n.checklist || [],
      })),
    };
  });
}

function hydrateSummaryCard(rawCard, digests, focusedRoadmapId) {
  if (!rawCard || typeof rawCard !== "object") return null;

  const target =
    digests.find((d) => d.id === rawCard.roadmapId) ||
    digests.find((d) => d.id === focusedRoadmapId) ||
    digests.find(
      (d) =>
        rawCard.title &&
        d.title.toLowerCase().includes(String(rawCard.title).toLowerCase())
    ) ||
    digests[0];

  if (!target) return null;

  return {
    roadmapId: target.id,
    title: target.title,
    level: target.level,
    progressPercent: target.progressPercent,
    completedLevels: target.completedLevels,
    totalLevels: target.totalLevels,
    timeInvestedMinutes: target.timeInvestedMinutes,
    currentNodeId: target.currentNodeId,
    currentLevelTitle: target.currentLevelTitle,
    nextMilestone: target.nextMilestone,
    insight:
      typeof rawCard.insight === "string" && rawCard.insight.trim()
        ? rawCard.insight.trim()
        : `You have completed ${target.completedLevels} of ${target.totalLevels} levels. Focus next on ${target.currentLevelTitle}.`,
  };
}

function normalizeQuizCard(rawCard) {
  if (!rawCard || typeof rawCard !== "object") return null;
  const options = Array.isArray(rawCard.options)
    ? rawCard.options.map((o) => String(o)).slice(0, 4)
    : [];
  if (!rawCard.question || options.length < 2) return null;

  const idx = Number(rawCard.correctIndex);
  const correctIndex =
    Number.isInteger(idx) && idx >= 0 && idx < options.length ? idx : 0;

  return {
    topicTitle: String(rawCard.topicTitle || "Concept Check"),
    question: String(rawCard.question),
    options,
    correctIndex,
    explanation: String(
      rawCard.explanation || "Review the core lesson concepts and try again."
    ),
  };
}

function buildFallbackMentorResponse(lastUserMessage, digests, focusedRoadmapId, focusedNodeId, stats) {
  const lower = (lastUserMessage || "").toLowerCase();
  const target =
    digests.find((d) => d.id === focusedRoadmapId) || digests[0] || null;
  const targetNode =
    target?.nodes?.find((n) => n.id === focusedNodeId) ||
    target?.nodes?.find((n) => n.status === "current") ||
    target?.nodes?.[0] ||
    null;

  if (lower.includes("quiz") && targetNode) {
    const firstTopic = targetNode.whatToLearn?.[0] || targetNode.title;
    return {
      reply: `Here is a quick knowledge check for ${targetNode.title}:`,
      cardType: "quiz",
      cardData: {
        topicTitle: targetNode.title,
        question: `What is the main objective of "${targetNode.title}"?`,
        options: [
          `A. Master ${firstTopic}`,
          "B. Skip foundational practice and jump to deployment",
          "C. Avoid testing edge cases until the final project",
          "D. Ignore prerequisites and focus only on theory",
        ],
        correctIndex: 0,
        explanation: `${targetNode.title} focuses on: ${firstTopic}.`,
      },
    };
  }

  if (
    (lower.includes("summar") ||
      lower.includes("progress") ||
      lower.includes("status") ||
      lower.includes("how am i")) &&
    target
  ) {
    return {
      reply: `Here is your live progress summary for ${target.title}:`,
      cardType: "roadmap_summary",
      cardData: hydrateSummaryCard({ roadmapId: target.id }, digests, focusedRoadmapId),
    };
  }

  if (lower.includes("practice") || lower.includes("question") || lower.includes("drill")) {
    const topic = targetNode?.title || target?.title || "your current skill";
    const practiceHint = targetNode?.practice
      ? `\n\nSuggested challenge from your roadmap: ${targetNode.practice}`
      : "";
    return {
      reply: `Here are 2 practice prompts for ${topic}:\n\n1. Explain the core concept of ${topic} in your own words and list 2 edge cases.\n2. Build a small 15-minute exercise applying ${targetNode?.whatToLearn?.[0] || topic} without looking at notes.${practiceHint}`,
      cardType: null,
      cardData: null,
    };
  }

  return {
    reply: target
      ? `You have ${digests.length} active roadmap(s) with ${stats?.topicsCompleted ?? 0} topics completed and a ${stats?.streak ?? 1}-day streak. Currently on "${target.title}" (${target.progressPercent}% complete, next up: ${target.currentLevelTitle}). Ask me to summarize a roadmap, explain a concept, or quiz you!`
      : "I'm ready to help! Create a roadmap first or ask me any learning question, and I can also quiz you or generate practice drills.",
    cardType: null,
    cardData: null,
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      messages = [],
      roadmaps = [],
      stats = {},
      profile = {},
      focusedRoadmapId = "all",
      focusedNodeId = null,
      userGroqApiKey = "",
    } = body;

    const cleanMessages = Array.isArray(messages)
      ? messages
          .filter((m) => m && (m.role === "user" || m.role === "assistant") && m.content)
          .slice(-12)
      : [];

    const lastUserMessage =
      [...cleanMessages].reverse().find((m) => m.role === "user")?.content || "";

    if (!lastUserMessage.trim()) {
      return NextResponse.json(
        { error: "Message content is required." },
        { status: 400 }
      );
    }

    const digests = buildRoadmapDigest(roadmaps);
    const groqKey = userGroqApiKey || process.env.GROQ_API_KEY;

    if (!groqKey) {
      const fallback = buildFallbackMentorResponse(
        lastUserMessage,
        digests,
        focusedRoadmapId,
        focusedNodeId,
        stats
      );
      return NextResponse.json({
        success: true,
        ...fallback,
        modelUsed: "deterministic-fallback",
      });
    }

    const focusedRoadmap =
      focusedRoadmapId && focusedRoadmapId !== "all"
        ? digests.find((d) => d.id === focusedRoadmapId) || null
        : null;
    const focusedNode =
      focusedNodeId && focusedRoadmap
        ? focusedRoadmap.nodes.find((n) => n.id === focusedNodeId) || null
        : null;

    const systemPrompt = `You are the SkillPath AI Mentor — a calm, clear, encouraging personal tutor.

LEARNER PROFILE:
- Name: ${profile?.full_name || profile?.username || "Learner"}
- Profession / Stage: ${profile?.profession || "Not specified"} (${profile?.student_status || "Not specified"})
- Known Skills (use as analogies when explaining new concepts!): ${
      Array.isArray(profile?.current_skills) && profile.current_skills.length > 0
        ? profile.current_skills.join(", ")
        : "None listed"
    }
- Areas of Interest (tailor practice examples toward these!): ${
      Array.isArray(profile?.areas_of_interest) && profile.areas_of_interest.length > 0
        ? profile.areas_of_interest.join(", ")
        : "General real-world projects"
    }
- Weekly Hours Budget: ${profile?.weekly_hours || 5} hrs/week
- Preferred Style: ${profile?.learning_style || "mixed"}

LEARNER STATS:
- Streak: ${stats?.streak ?? 1} day(s)
- Topics Completed: ${stats?.topicsCompleted ?? 0}
- Total Learning Time: ${stats?.learningTimeMinutes ?? 0} minutes
- Milestones Reached: ${stats?.milestonesReached ?? 0}

ACTIVE FOCUS:
- Focused Roadmap ID: ${focusedRoadmapId || "all"}
- Focused Level: ${focusedNode ? `${focusedNode.title} (Status: ${focusedNode.status})` : "None specific"}

ALL USER ROADMAPS & LIVE PROGRESS (JSON):
${JSON.stringify(digests)}

RESPONSE FORMAT (STRICT JSON ONLY):
Always return a single valid JSON object with these exact keys:
{
  "reply": string,
  "cardType": null | "roadmap_summary" | "quiz",
  "cardData": null | object
}

RULES:
1. Keep "reply" concise, well-spaced, and easy to read (use short paragraphs or numbered items, avoid clutter).
2. SUMMARY CARD RULE: Whenever the user asks for a summary, progress overview, status, or "how am I doing" about a roadmap (or their overall progress), set "cardType": "roadmap_summary" and "cardData": { "roadmapId": "<exact id from roadmaps>", "title": "<title>", "insight": "<1-2 concise sentences summarizing progress and recommending the immediate next step>" }.
3. QUIZ CARD RULE: Whenever the user explicitly asks to be quizzed ("quiz me", "test me", "knowledge check", "next question"), set "cardType": "quiz" and "cardData": { "topicTitle": "<level title>", "question": "<clear question>", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "correctIndex": 0-3, "explanation": "<clear 1-2 sentence explanation>" }.
4. DOUBTS & PRACTICE QUESTIONS: For doubts, explanations, or requests for extra practice questions/drills, set "cardType": null, "cardData": null, and provide clear numbered drills or analogy-driven explanations in "reply".`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqKey}`,
      },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          ...cleanMessages.map((m) => ({
            role: m.role,
            content: String(m.content),
          })),
        ],
        response_format: { type: "json_object" },
        temperature: 0.5,
        max_tokens: 4096,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`Groq Mentor API error ${response.status}:`, errText);
      const fallback = buildFallbackMentorResponse(
        lastUserMessage,
        digests,
        focusedRoadmapId,
        focusedNodeId,
        stats
      );
      return NextResponse.json({
        success: true,
        ...fallback,
        modelUsed: "deterministic-fallback",
      });
    }

    const data = await response.json();
    const rawContent = data.choices?.[0]?.message?.content || "{}";
    const cleaned = rawContent
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      parsed = { reply: rawContent, cardType: null, cardData: null };
    }

    let cardType = parsed.cardType || null;
    let cardData = parsed.cardData || null;

    if (cardType === "roadmap_summary") {
      cardData = hydrateSummaryCard(cardData, digests, focusedRoadmapId);
      if (!cardData) cardType = null;
    } else if (cardType === "quiz") {
      cardData = normalizeQuizCard(cardData);
      if (!cardData) cardType = null;
    } else {
      cardType = null;
      cardData = null;
    }

    return NextResponse.json({
      success: true,
      reply:
        typeof parsed.reply === "string" && parsed.reply.trim()
          ? parsed.reply.trim()
          : "Here is what I found based on your roadmap:",
      cardType,
      cardData,
      modelUsed: `groq:${GROQ_MODEL}`,
    });
  } catch (error) {
    console.error("AI Mentor API error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to get mentor response." },
      { status: 500 }
    );
  }
}
