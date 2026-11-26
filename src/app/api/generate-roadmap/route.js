import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// === BACKUP MODEL: Groq LPU (openai/gpt-oss-120b) ===
async function callGroqBackup(prompt, groqApiKey) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${groqApiKey}`,
    },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content:
            "You are the master curriculum architect for SkillPath AI. You MUST output strictly a valid JSON object matching the requested schema with NO markdown fences, NO commentary, and NO preamble.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 8192,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Groq API returned ${response.status}: ${errorBody}`);
  }

  const data = await response.json();
  const rawText = data.choices?.[0]?.message?.content || "";
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  return JSON.parse(cleaned);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { formData, profile, userApiKey, userGroqApiKey } = body;

    if (!formData || !formData.skill) {
      return NextResponse.json(
        { error: "Missing required skill parameter." },
        { status: 400 }
      );
    }

    const apiKey =
      userApiKey ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY;

    const groqKey =
      userGroqApiKey ||
      process.env.GROQ_API_KEY;

    // === PRIMARY CONTEXT (from creation steps) ===
    const skill = formData.skill.trim();
    const level = formData.level || "beginner";
    const timeCommitment = formData.time || "30";
    const goal = formData.goal?.trim() || `Master ${skill}`;
    const learningStyle = formData.style || "mixed";

    // === SECONDARY CONTEXT (from user profile) ===
    const profession = profile?.profession || "";
    const studentStatus = profile?.student_status || "";
    const userStyle = profile?.learning_style || "";
    const weeklyHours = profile?.weekly_hours || 5;
    const areasOfInterest = Array.isArray(profile?.areas_of_interest)
      ? profile.areas_of_interest
      : [];
    const currentSkills = Array.isArray(profile?.current_skills)
      ? profile.current_skills
      : [];
    const generalGoals = profile?.learning_goals || "";

    if (!apiKey && !groqKey) {
      const fallbackRoadmap = generateFallbackRoadmap({
        skill,
        level,
        timeCommitment,
        goal,
        learningStyle: learningStyle || userStyle || "mixed",
        profession,
        studentStatus,
        weeklyHours,
        currentSkills,
        areasOfInterest,
        generalGoals,
      });

      return NextResponse.json({
        success: true,
        roadmap: fallbackRoadmap,
        generatedBy: "deterministic-fallback",
      });
    }

    const prompt = `You are the master curriculum architect for "SkillPath AI", an adaptive learning engine that turns any skill (physical, digital, creative, or academic) into structured, progressive video-game-like levels.

Generate a comprehensive, highly personalized learning roadmap based on the following multi-layered context:

=== PRIMARY CONTEXT (from roadmap creation steps) ===
- Skill to Learn: ${skill}
- Starting Proficiency Level: ${level} (beginner = completely new, intermediate = knows basics, advanced = experienced)
- Primary Target Goal: ${goal}
- Daily Study Commitment: ${timeCommitment} minutes per day
- Preferred Learning Format: ${learningStyle}

=== SECONDARY CONTEXT (from learner's user profile) ===
- Current Profession / Occupation: ${profession || "Not specified"}
- Academic / Career Stage: ${studentStatus || "Not specified"}
- Total Weekly Availability: ${weeklyHours} hours per week
- Skills Already Learned / Mastered: ${
      currentSkills.length > 0 ? currentSkills.join(", ") : "None specified"
    }
  * CRITICAL PEDAGOGICAL RULE: Do NOT waste time teaching the basics of these already learned skills! Instead, use them as intuitive analogies to explain new concepts faster (e.g. if the learner knows Python, explain JavaScript concepts by contrasting them with Python).
- Areas of Interest & Passions: ${
      areasOfInterest.length > 0 ? areasOfInterest.join(", ") : "General real-world applications"
    }
  * CRITICAL RELEVANCE RULE: Tailor all practical exercises, hands-on challenges, and project milestones toward these specific interests (e.g., if interested in Fintech, project challenges should involve financial data or ledgers; if interested in Game Dev, challenges should build game systems).
- Learner's Broad Goals: ${generalGoals || "Not specified"}

=== CURRICULUM ARCHITECTURE REQUIREMENTS ===
1. Structure the roadmap into 3 to 5 logical macro "stages" (e.g., Foundations & Architecture, Core Mechanics, Applied Workflows, Capstone Mastery).
2. Generate 7 to 12 progressive "levels" (nodes) across the stages in strict sequence (Level 1 to Level N).
3. Level Types must be:
   - "lesson": regular progressive topic level
   - "milestone": stage checkpoint or hands-on mini-project
   - "final": the ultimate capstone milestone of the entire roadmap
4. Each level MUST have the following specific fields:
   - "id": sequential string ("node-1", "node-2", etc.)
   - "levelNumber": sequential integer (1, 2, 3...)
   - "order": sequential integer (1, 2, 3...)
   - "title": concise, professional topic title (e.g. "Level 1: Environment Setup & Core Syntax")
   - "type": "lesson" | "milestone" | "final"
   - "estimatedMinutes": integer between 20 and 120 based on the daily commitment
   - "stageId": must correspond to one of the stage IDs
   - "stageName": human-readable name of the parent stage
   - "description": deep, instructional explanation of what specifically the user will learn, why it matters, and how it advances their target goal.
   - "whatToLearn": array of 3 to 5 clear, specific concepts, theories, or key takeaways covered in this level.
   - "resources": 2 to 4 high-yield, curated learning resources. Each resource must have:
     - "title": specific name of the documentation, course, guide, video, or exercise
     - "type": "docs" | "video" | "tutorial" | "exercise"
     - "url": real, helpful URL (e.g. official docs, MDN, YouTube, Wikipedia, GitHub, or relevant authoritative site)
     - "description": brief advice on what specific section to focus on in this resource
     * PREFERRED VIDEO PLATFORM RULE: When providing video resources (type: "video"), the most preferable video platform MUST be YouTube. Always provide high-quality direct YouTube video links or curated YouTube search queries (e.g. https://www.youtube.com/results?search_query=...). Do not use other video platforms unless YouTube has no relevant content.
   - "practice": actionable, real-world exercise or project challenge tailored to their target goal and areas of interest.
   - "checklist": array of 2 to 4 specific, actionable tasks the learner must complete to master this level.
   - "contextTip": a personalized tip or analogy specifically connecting this level's subject to the learner's existing skills or occupation.
   - "prerequisites": array of IDs of the preceding level(s) (e.g. node-1 has empty array [], node-2 has ["node-1"], etc.)

=== TOP-LEVEL JSON OUTPUT SHAPE ===
Return a single valid JSON object with these exact top-level keys:
- "title": string (e.g., "Origami Craft Mastery Path")
- "description": string (2-3 sentences summarizing the personalized journey)
- "shortDescription": string (concise 1-sentence summary, <= 120 chars)
- "estimatedWeeks": string (e.g., "6")
- "stages": array of 3 to 5 stage objects, each with { "id": "stage-1", "name": string, "order": integer, "description": string }
- "nodes": array of 7 to 12 progressive level objects in strict sequence matching the fields below.

Return strictly a valid JSON object matching the requested schema.`;

    const schema = {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        shortDescription: { type: "string" },
        estimatedWeeks: { type: "string" },
        stages: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              name: { type: "string" },
              order: { type: "integer" },
              description: { type: "string" },
            },
            required: ["id", "name", "order", "description"],
          },
        },
        nodes: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              levelNumber: { type: "integer" },
              title: { type: "string" },
              description: { type: "string" },
              type: {
                type: "string",
                enum: ["lesson", "milestone", "final"],
              },
              estimatedMinutes: { type: "integer" },
              stageId: { type: "string" },
              stageName: { type: "string" },
              whatToLearn: {
                type: "array",
                items: { type: "string" },
              },
              resources: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    type: {
                      type: "string",
                      enum: ["docs", "video", "tutorial", "exercise"],
                    },
                    url: { type: "string" },
                    description: { type: "string" },
                  },
                  required: ["title", "type", "url", "description"],
                },
              },
              practice: { type: "string" },
              checklist: {
                type: "array",
                items: { type: "string" },
              },
              contextTip: { type: "string" },
              prerequisites: {
                type: "array",
                items: { type: "string" },
              },
              order: { type: "integer" },
            },
            required: [
              "id",
              "levelNumber",
              "title",
              "description",
              "type",
              "estimatedMinutes",
              "stageId",
              "stageName",
              "whatToLearn",
              "resources",
              "practice",
              "checklist",
              "contextTip",
              "prerequisites",
              "order",
            ],
          },
        },
      },
      required: [
        "title",
        "description",
        "shortDescription",
        "estimatedWeeks",
        "stages",
        "nodes",
      ],
    };

    let roadmap = null;
    let modelUsed = null;

    // 1. Primary Attempt: Google Gemini (3.8-flash -> 3.7-flash -> 3.1-flash-lite with per-attempt timeout)
    if (apiKey) {
      const ai = new GoogleGenAI({ apiKey });
      const geminiModels = [
        "gemini-3.8-flash",
        "gemini-3.7-flash",
        "gemini-3.1-flash-lite",
      ];

      for (const modelName of geminiModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: schema,
              temperature: 0.7,
              abortSignal: AbortSignal.timeout(12000),
            },
          });

          const rawText = (response.text || "")
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();

          const parsed = JSON.parse(rawText);
          if (
            Array.isArray(parsed?.nodes) &&
            parsed.nodes.length > 0 &&
            Array.isArray(parsed?.stages) &&
            parsed.stages.length > 0
          ) {
            roadmap = parsed;
            modelUsed = modelName;
            break;
          }
        } catch (geminiError) {
          console.warn(
            `Gemini model ${modelName} failed:`,
            geminiError?.status || geminiError?.name || "",
            geminiError?.message
          );
        }
      }

      if (!roadmap) {
        console.warn("All Gemini attempts failed. Activating Groq backup...");
      }
    }

    // 2. Secondary Attempt: Groq Backup (openai/gpt-oss-120b)
    if ((!roadmap || !roadmap.nodes || roadmap.nodes.length === 0) && groqKey) {
      try {
        console.log("Generating curriculum using Groq backup model (openai/gpt-oss-120b)...");
        roadmap = await callGroqBackup(prompt, groqKey);
        modelUsed = "groq:openai/gpt-oss-120b";
        console.log("Successfully generated roadmap using Groq openai/gpt-oss-120b!");
      } catch (groqError) {
        console.error("Groq backup model failed:", groqError?.message);
      }
    }

    // 3. Final Safety Net: Offline Deterministic Generator
    if (!roadmap || !roadmap.nodes || roadmap.nodes.length === 0) {
      console.warn("Using offline deterministic fallback roadmap generator.");
      roadmap = generateFallbackRoadmap({
        skill,
        level,
        timeCommitment,
        goal,
        learningStyle: learningStyle || userStyle || "mixed",
        profession,
        studentStatus,
        weeklyHours,
        currentSkills,
        areasOfInterest,
        generalGoals,
      });
      modelUsed = "deterministic-fallback";
    }

    // Initialize level progression statuses
    const nodes = (roadmap.nodes || []).map((node, index) => {
      let status = "locked";
      if (index === 0) status = "current";
      else if (index === 1) status = "available";

      return {
        ...node,
        levelNumber: node.levelNumber || index + 1,
        order: node.order || index + 1,
        status,
        whatToLearn: Array.isArray(node.whatToLearn) ? node.whatToLearn : [],
        checklist: Array.isArray(node.checklist) ? node.checklist : [],
        contextTip: node.contextTip || "",
        resources: Array.isArray(node.resources) ? node.resources : [],
      };
    });

    const formattedRoadmap = {
      title: roadmap.title || `${skill} Mastery Path`,
      description: roadmap.description || goal,
      shortDescription:
        roadmap.shortDescription ||
        `Structured progression path for ${skill} tailored for ${level} level.`,
      level: level,
      learningStyle: learningStyle || "mixed",
      estimatedWeeks: String(roadmap.estimatedWeeks || "6"),
      completedCount: 0,
      totalCount: nodes.length,
      currentNodeId: nodes[0]?.id || "node-1",
      stages: roadmap.stages || [],
      nodes: nodes,
      levels: nodes, // provide both for clarity and compatibility
      generatedBy: modelUsed,
    };

    return NextResponse.json({
      success: true,
      roadmap: formattedRoadmap,
    });
  } catch (error) {
    console.error("Gemini Roadmap Generation Error (falling back to contextual curriculum):", error);

    try {
      const body = await request.clone().json().catch(() => ({}));
      const { formData = {}, profile = {} } = body;
      const fallbackRoadmap = generateFallbackRoadmap({
        skill: formData.skill || "Skill",
        level: formData.level || "beginner",
        timeCommitment: formData.time || "30",
        goal: formData.goal || "Mastery",
        learningStyle: formData.style || "mixed",
        profession: profile?.profession,
        studentStatus: profile?.student_status,
        weeklyHours: profile?.weekly_hours || 5,
        currentSkills: profile?.current_skills,
        areasOfInterest: profile?.areas_of_interest,
        generalGoals: profile?.learning_goals,
      });

      return NextResponse.json({
        success: true,
        roadmap: fallbackRoadmap,
      });
    } catch {
      return NextResponse.json(
        {
          error: error.message || "Failed to generate roadmap.",
          success: false,
        },
        { status: 500 }
      );
    }
  }
}

// Smart context-aware fallback generator when API key is not supplied
function generateFallbackRoadmap({
  skill,
  level,
  timeCommitment,
  goal,
  learningStyle,
  profession,
  studentStatus,
  weeklyHours,
  currentSkills,
  areasOfInterest,
  generalGoals,
}) {
  const stages = [
    {
      id: "stage-1",
      name: "Foundations & Mental Models",
      order: 1,
      description: `Core fundamentals, tooling setup, and mental paradigms for ${skill}.`,
    },
    {
      id: "stage-2",
      name: "Core Workflows & Patterns",
      order: 2,
      description: `Essential techniques, best practices, and repeatable patterns.`,
    },
    {
      id: "stage-3",
      name: "Applied Project Challenges",
      order: 3,
      description: `Hands-on implementation tackling real-world problems in your interest areas.`,
    },
    {
      id: "stage-4",
      name: "Capstone & Target Goal Mastery",
      order: 4,
      description: `Building and polishing your ultimate project: ${goal}.`,
    },
  ];

  const interestTag =
    areasOfInterest && areasOfInterest.length > 0
      ? areasOfInterest[0]
      : "real-world application";

  const knownSkill =
    currentSkills && currentSkills.length > 0
      ? currentSkills[0]
      : profession || "your background";

  const dailyMinutes = parseInt(timeCommitment, 10) || 45;

  const nodes = [
    {
      id: "node-1",
      levelNumber: 1,
      order: 1,
      title: `Orientation & Core Ecosystem`,
      description: `Understand the foundational concepts, terminology, and modern toolchain of ${skill}. Set up a clean, productive working environment.`,
      status: "current",
      type: "lesson",
      estimatedMinutes: dailyMinutes,
      stageId: "stage-1",
      stageName: "Foundations & Mental Models",
      prerequisites: [],
      whatToLearn: [
        `Core architecture and fundamental terminology of ${skill}`,
        "Setting up your development tools, extensions, and workflow",
        "Understanding common pitfalls and industry standards",
      ],
      contextTip: `Since you have experience with ${knownSkill}, use your existing mental models of structure and logic to rapidly absorb ${skill}'s paradigms.`,
      practice: `Set up a complete workspace for ${skill} and build your initial "Hello World" or starter prototype themed around ${interestTag}.`,
      checklist: [
        `Install required runtime, CLI, or tools for ${skill}`,
        "Initialize your project repository or workspace",
        "Run your first working example without errors",
      ],
      resources: [
        {
          title: `${skill} Official Quickstart & Documentation`,
          type: "docs",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} official documentation quickstart`)}`,
          description: "Read the overview section and follow the recommended getting-started flow.",
        },
        {
          title: `${skill} Fundamentals Crash Course`,
          type: "video",
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${skill} crash course for beginners`)}`,
          description: "Watch the first 30 minutes to visualize key concepts in action.",
        },
      ],
    },
    {
      id: "node-2",
      levelNumber: 2,
      order: 2,
      title: "Core Mechanics & Syntax Patterns",
      description: `Master the primary mechanics and daily idioms that power ${skill}. Build intuition for how state, data, and flow interact.`,
      status: "available",
      type: "lesson",
      estimatedMinutes: Math.round(dailyMinutes * 1.2),
      stageId: "stage-1",
      stageName: "Foundations & Mental Models",
      prerequisites: ["node-1"],
      whatToLearn: [
        `Key syntax patterns and essential conventions in ${skill}`,
        "Managing data flow, inputs, outputs, and side effects",
        "Writing clean, readable, and maintainable units",
      ],
      contextTip: `Notice how data passing in ${skill} compares to parameter passing in ${knownSkill}—drawing direct parallels will double your speed.`,
      practice: `Complete 3 focused exercises breaking down the essential rules of ${skill}, applied to a ${interestTag} problem.`,
      checklist: [
        "Write 3 test functions or modules implementing core mechanics",
        "Inspect execution flow and debug a deliberately induced error",
        "Refactor your code following clean code conventions",
      ],
      resources: [
        {
          title: `Deep Dive into ${skill} Core Mechanics`,
          type: "tutorial",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} core mechanics best practices`)}`,
          description: "Follow the interactive examples step-by-step.",
        },
        {
          title: `${skill} Exercises & Interactive Playground`,
          type: "exercise",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} practice exercises`)}`,
          description: "Solve challenges to reinforce syntax memory.",
        },
      ],
    },
    {
      id: "node-3",
      levelNumber: 3,
      order: 3,
      title: "Foundations Milestone: Starter Prototype",
      description: `Synthesize everything learned so far into a coherent mini-milestone. Validate your core grasp before advancing to complex workflows.`,
      status: "locked",
      type: "milestone",
      estimatedMinutes: Math.round(dailyMinutes * 1.5),
      stageId: "stage-1",
      stageName: "Foundations & Mental Models",
      prerequisites: ["node-2"],
      whatToLearn: [
        "Assembling discrete components into a coherent subsystem",
        "Configuring build, test, and verification pipelines",
        "Basic performance optimization and memory hygiene",
      ],
      contextTip: `Your profile indicates an interest in ${interestTag}. This milestone is your first opportunity to build something directly in that domain.`,
      practice: `Build an end-to-end standalone starter project incorporating the fundamentals learned in Stage 1 tailored to ${interestTag}.`,
      checklist: [
        "Plan the architecture on paper or in a quick diagram",
        "Implement the project with proper structure and commenting",
        "Verify all edge cases and document instructions in a README",
      ],
      resources: [
        {
          title: `Architecture Patterns for ${skill}`,
          type: "docs",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} architecture patterns`)}`,
          description: "Study how seasoned developers organize their folders and modules.",
        },
      ],
    },
    {
      id: "node-4",
      levelNumber: 4,
      order: 4,
      title: "Intermediate Workflows & Tooling",
      description: `Elevate your workflow with production-grade patterns, modular separation of concerns, and robust error resilience.`,
      status: "locked",
      type: "lesson",
      estimatedMinutes: dailyMinutes,
      stageId: "stage-2",
      stageName: "Core Workflows & Patterns",
      prerequisites: ["node-3"],
      whatToLearn: [
        "Modular architecture and abstraction layers",
        "Error handling, graceful degradation, and logging",
        "Async operations and external data integration",
      ],
      contextTip: `As a ${profession || "learner"}, structuring systems for reliability will save hours of debugging later on.`,
      practice: `Implement an asynchronous data or event pipeline in ${skill} that handles errors gracefully.`,
      checklist: [
        "Add comprehensive try/catch or result-based error handling",
        "Test failure modes and unexpected inputs",
        "Benchmark the latency or execution time",
      ],
      resources: [
        {
          title: `Intermediate ${skill} Deep Dive`,
          type: "video",
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`intermediate ${skill} tutorial`)}`,
          description: "Watch demonstrations of production-level design patterns.",
        },
      ],
    },
    {
      id: "node-5",
      levelNumber: 5,
      order: 5,
      title: "Production Patterns & State Management",
      description: `Learn how complex applications manage state and scale across multiple connected layers without spaghetti code.`,
      status: "locked",
      type: "lesson",
      estimatedMinutes: Math.round(dailyMinutes * 1.3),
      stageId: "stage-2",
      stageName: "Core Workflows & Patterns",
      prerequisites: ["node-4"],
      whatToLearn: [
        "Predictable state transitions and immutability",
        "Decoupling business logic from presentation",
        "Testing strategies: unit, integration, and end-to-end",
      ],
      contextTip: `Relate state transitions to patterns you already know in ${knownSkill}—single source of truth remains the golden rule.`,
      practice: `Refactor your earlier milestone to use a centralized state management pattern.`,
      checklist: [
        "Establish a centralized state store or controller",
        "Write 3 integration tests verifying state changes",
        "Ensure no unwanted side effects leak into components",
      ],
      resources: [
        {
          title: `State Management & Architecture in ${skill}`,
          type: "docs",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} state management guide`)}`,
          description: "Review pattern trade-offs before choosing your approach.",
        },
      ],
    },
    {
      id: "node-6",
      levelNumber: 6,
      order: 6,
      title: "Real-World Domain Project",
      description: `Build an ambitious feature combining multiple intermediate concepts, applied directly to ${interestTag}.`,
      status: "locked",
      type: "milestone",
      estimatedMinutes: Math.round(dailyMinutes * 1.8),
      stageId: "stage-3",
      stageName: "Applied Project Challenges",
      prerequisites: ["node-5"],
      whatToLearn: [
        `Integrating real APIs or datasets into ${skill}`,
        "User experience polish, responsive feedback, and micro-interactions",
        "Security considerations, sanitization, and best practices",
      ],
      contextTip: `This project directly supports your goal: ${goal}. Build it with portfolio quality in mind.`,
      practice: `Build an interactive application addressing a real challenge in ${interestTag} using ${skill}.`,
      checklist: [
        `Draft specifications for the ${interestTag} project`,
        "Implement core interactive user flows",
        "Add automated test coverage and polish UX",
      ],
      resources: [
        {
          title: `Real-World Case Studies in ${skill}`,
          type: "tutorial",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} real world project tutorial`)}`,
          description: "Analyze how production systems solve similar problems.",
        },
      ],
    },
    {
      id: "node-7",
      levelNumber: 7,
      order: 7,
      title: "Performance & Optimization",
      description: `Identify bottlenecks, profile execution, and optimize speed, memory, and payload size like a senior practitioner.`,
      status: "locked",
      type: "lesson",
      estimatedMinutes: dailyMinutes,
      stageId: "stage-3",
      stageName: "Applied Project Challenges",
      prerequisites: ["node-6"],
      whatToLearn: [
        "Profiling tools and measuring performance metrics",
        "Caching strategies and lazy loading",
        "Bundle or binary size optimization",
      ],
      contextTip: `Apply analytical thinking from your ${profession || "studies"} to benchmark before and after optimization.`,
      practice: `Profile your Stage 3 project, identify 2 bottlenecks, and measure the performance improvement after refactoring.`,
      checklist: [
        "Record a performance baseline using profiling tools",
        "Optimize the slowest operation or render cycle",
        "Confirm 20%+ performance gain with metrics",
      ],
      resources: [
        {
          title: `Performance Optimization Guide for ${skill}`,
          type: "docs",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} performance optimization guide`)}`,
          description: "Learn how to use native profiling tools effectively.",
        },
      ],
    },
    {
      id: "node-8",
      levelNumber: 8,
      order: 8,
      title: `Capstone Milestone: ${goal}`,
      description: `The pinnacle of your roadmap: deliver your primary target goal (${goal}). Build, polish, document, and deploy a complete production-grade solution.`,
      status: "locked",
      type: "final",
      estimatedMinutes: Math.round(dailyMinutes * 2.5),
      stageId: "stage-4",
      stageName: "Capstone & Target Goal Mastery",
      prerequisites: ["node-7"],
      whatToLearn: [
        "End-to-end project execution from design to deployment",
        "Production deployment, monitoring, and error tracking",
        "Writing comprehensive technical documentation and portfolio presentation",
      ],
      contextTip: `Congratulations! Completing this capstone demonstrates mastery of ${skill} and satisfies your primary goal: "${goal}".`,
      practice: `Deliver the complete capstone project: ${goal}. Polish code, write documentation, and deploy live.`,
      checklist: [
        "Complete all primary feature deliverables for your goal",
        "Perform end-to-end testing across all user paths",
        "Deploy to production or publish your completed work",
        "Add project to your portfolio or share with your network",
      ],
      resources: [
        {
          title: `Production Deployment & Readiness Checklist`,
          type: "docs",
          url: `https://www.google.com/search?q=${encodeURIComponent(`${skill} production deployment checklist`)}`,
          description: "Follow the checklist before shipping your capstone.",
        },
        {
          title: `Showcasing ${skill} Projects in Your Portfolio`,
          type: "tutorial",
          url: `https://www.google.com/search?q=${encodeURIComponent("how to showcase developer portfolio projects")}`,
          description: "Learn how to write compelling case studies that impress employers and clients.",
        },
      ],
    },
  ];

  return {
    title: `${skill} Mastery Path`,
    description: `A custom-tailored curriculum designed for a ${level} learner with a background in ${
      profession || "learning"
    }, targeting: ${goal}.`,
    shortDescription: `Personalized ${skill} roadmap with progressive stages, curated resources, and practice challenges.`,
    level,
    learningStyle,
    estimatedWeeks: weeklyHours >= 15 ? "4" : weeklyHours >= 8 ? "6" : "10",
    completedCount: 0,
    totalCount: nodes.length,
    currentNodeId: "node-1",
    stages,
    nodes,
    levels: nodes,
  };
}

