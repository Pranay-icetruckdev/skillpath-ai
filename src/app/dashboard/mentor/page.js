"use client";

import { Suspense, useState, useEffect, useRef, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import RoadmapSummaryCard from "@/components/mentor/RoadmapSummaryCard";
import QuizCard from "@/components/mentor/QuizCard";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";
import {
  listMentorSessions,
  createMentorSession,
  fetchMentorMessages,
  appendMentorMessages,
  deleteMentorSession,
} from "@/lib/supabase/mentor-storage";

let msgSequence = 0;
function nextMessageId(prefix) {
  msgSequence += 1;
  return `${prefix}-${msgSequence}`;
}

function AlertCircleIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.25V10.5" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

function MentorWorkspace() {
  const searchParams = useSearchParams();
  const initialRoadmapParam = searchParams.get("roadmapId");
  const initialNodeParam = searchParams.get("nodeId");

  const { user, profile } = useAuth();
  const { roadmaps, stats } = useRoadmaps();

  const [focusedRoadmapId, setFocusedRoadmapId] = useState(
    initialRoadmapParam || "all"
  );
  const [focusedNodeId, setFocusedNodeId] = useState(initialNodeParam || null);

  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [showHistoryMenu, setShowHistoryMenu] = useState(false);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const messagesEndRef = useRef(null);
  const historyRef = useRef(null);

  // Load saved mentor sessions
  useEffect(() => {
    let active = true;
    async function load() {
      const { sessions: loaded } = await listMentorSessions(user?.id);
      if (active) {
        setSessions(loaded);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user?.id]);

  // Close history dropdown on outside click
  useEffect(() => {
    function handleOutside(e) {
      if (historyRef.current && !historyRef.current.contains(e.target)) {
        setShowHistoryMenu(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const focusedRoadmap = useMemo(() => {
    if (!focusedRoadmapId || focusedRoadmapId === "all") return null;
    return roadmaps.find((r) => r.id === focusedRoadmapId) || null;
  }, [roadmaps, focusedRoadmapId]);

  const focusedNode = useMemo(() => {
    if (!focusedNodeId || !focusedRoadmap) return null;
    return (
      (focusedRoadmap.nodes || []).find((n) => n.id === focusedNodeId) || null
    );
  }, [focusedRoadmap, focusedNodeId]);

  const topicsCompleted = Math.max(
    stats?.topicsCompleted ?? 0,
    profile?.topics_completed ?? 0
  );
  const streak = Math.max(profile?.streak ?? 1, topicsCompleted > 0 ? 1 : 0);

  const userDisplayLabel =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "YOU";

  const handleSelectSession = async (session) => {
    setShowHistoryMenu(false);
    setActiveSessionId(session.id);
    setErrorMsg("");
    if (session.roadmap_id) {
      setFocusedRoadmapId(session.roadmap_id);
    }
    const loadedMsgs = await fetchMentorMessages(session.id, user?.id);
    setMessages(loadedMsgs);
  };

  const handleNewChat = () => {
    setActiveSessionId(null);
    setMessages([]);
    setErrorMsg("");
    setShowHistoryMenu(false);
  };

  const handleDeleteSession = async (sessionId, e) => {
    e.stopPropagation();
    await deleteMentorSession(sessionId, user?.id);
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      handleNewChat();
    }
  };

  const sendPrompt = async (textOverride) => {
    const promptText = (textOverride ?? input).trim();
    if (!promptText || isSending) return;

    setErrorMsg("");
    if (!textOverride) setInput("");

    const userMsg = {
      id: nextMessageId("u"),
      role: "user",
      content: promptText,
      cardType: null,
      cardData: null,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsSending(true);

    try {
      // Ensure a session exists for saved chats
      let sessionIdToUse = activeSessionId;
      let isNewSession = false;
      if (!sessionIdToUse) {
        const { session } = await createMentorSession({
          userId: user?.id,
          roadmapId: focusedRoadmapId,
          title: promptText.slice(0, 60),
        });
        sessionIdToUse = session.id;
        isNewSession = true;
        setActiveSessionId(session.id);
        setSessions((prev) => [session, ...prev]);
      }

      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          roadmaps,
          stats: {
            streak,
            topicsCompleted,
            learningTimeMinutes: stats?.learningTimeMinutes ?? 0,
            milestonesReached: stats?.milestonesReached ?? 0,
          },
          profile,
          focusedRoadmapId,
          focusedNodeId,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Mentor could not respond.");
      }

      const assistantMsg = {
        id: nextMessageId("a"),
        role: "assistant",
        content: data.reply || "",
        cardType: data.cardType || null,
        cardData: data.cardData || null,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      await appendMentorMessages({
        sessionId: sessionIdToUse,
        userId: user?.id,
        newTitle: isNewSession ? promptText.slice(0, 60) : undefined,
        messagesToAdd: [userMsg, assistantMsg],
      });
    } catch (err) {
      console.error("Mentor send error:", err);
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const starterCards = [
    {
      title: "Summarize a Roadmap",
      desc: "Get a live progress card & next milestone.",
      icon: Icon.Book,
      prompt: focusedRoadmap
        ? `Summarize my progress on ${focusedRoadmap.title}`
        : "Summarize my current roadmap progress",
    },
    {
      title: "Clear a Doubt",
      desc: "Explain any concept using skills you already know.",
      icon: Icon.Question,
      prompt: focusedNode
        ? `Explain ${focusedNode.title} clearly with examples`
        : "Explain the current level I am learning in simple terms",
    },
    {
      title: "Practice Questions",
      desc: "Get targeted drills tailored to your goals.",
      icon: Icon.Target,
      prompt: focusedNode
        ? `Give me 2 practice questions for ${focusedNode.title}`
        : "Give me 2 practice questions for my current level",
    },
    {
      title: "Quiz Me",
      desc: "Take a quick multiple-choice mastery check.",
      icon: Icon.CheckCircle,
      prompt: focusedNode
        ? `Quiz me on ${focusedNode.title}`
        : "Quiz me on my current roadmap level",
    },
  ];

  const quickChips = [
    {
      label: "Summarize roadmap",
      prompt: focusedRoadmap
        ? `Summarize my progress on ${focusedRoadmap.title}`
        : "Summarize my current roadmap progress",
    },
    {
      label: "More practice questions",
      prompt: "Give me 2 more practice questions for my current level",
    },
    {
      label: "Quiz me",
      prompt: "Quiz me on my current level",
    },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] lg:h-screen bg-[#0E0F11]">
      {/* Top Bar */}
      <header className="px-4 sm:px-6 py-3.5 min-h-[60px] border-b border-[#262930] bg-[#121418] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-[16px] font-semibold tracking-tight text-[#F2F0EA]">
            AI Mentor
          </h1>
          <span className="font-mono-tech text-[11px] text-[#6C6A65]">
            {roadmaps.length} {roadmaps.length === 1 ? "roadmap" : "roadmaps"}{" "}
            synced
            {" • "}
            {topicsCompleted} topics done
            {" • "}
            {streak}d streak
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Focus Roadmap Selector */}
          <select
            aria-label="Focus Roadmap"
            value={focusedRoadmapId}
            onChange={(e) => {
              setFocusedRoadmapId(e.target.value);
              setFocusedNodeId(null);
            }}
            className="px-3 py-1.5 rounded-md bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] text-[12.5px] text-[#F2F0EA] outline-none cursor-pointer max-w-[180px] transition-colors"
          >
            <option value="all">All Roadmaps</option>
            {roadmaps.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>

          {/* Saved Conversations Dropdown */}
          <div className="relative" ref={historyRef}>
            <button
              type="button"
              onClick={() => setShowHistoryMenu((v) => !v)}
              aria-expanded={showHistoryMenu}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[12.5px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
            >
              <Icon.Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Saved</span>
              {sessions.length > 0 && (
                <span className="font-mono-tech text-[11px] text-[#6C6A65]">
                  ({sessions.length})
                </span>
              )}
            </button>

            {showHistoryMenu && (
              <div className="absolute right-0 mt-2 w-72 rounded-lg bg-[#15171A] border border-[#262930] z-30 overflow-hidden">
                <div className="px-3.5 py-2.5 border-b border-[#262930] bg-[#121418] font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#6C6A65]">
                  Saved Conversations
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-[#262930]">
                  {sessions.length > 0 ? (
                    sessions.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => handleSelectSession(s)}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#1C1F24] cursor-pointer transition-colors ${
                          activeSessionId === s.id
                            ? "bg-[#1C1F24] border-l-2 border-l-[#E05A3A]"
                            : ""
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-[#F2F0EA] truncate">
                            {s.title || "Mentor Session"}
                          </p>
                          <p className="font-mono-tech text-[10.5px] text-[#6C6A65] mt-0.5">
                            {new Date(
                              s.updated_at || s.created_at
                            ).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSession(s.id, e)}
                          title="Delete conversation"
                          aria-label="Delete conversation"
                          className="p-1.5 rounded text-[#6C6A65] hover:text-[#D64545] hover:bg-[#D64545]/10 transition-colors cursor-pointer shrink-0"
                        >
                          <Icon.Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-center text-[12.5px] text-[#6C6A65]">
                      No saved chats yet. Start asking a question!
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* New Chat */}
          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[12.5px] text-[#F2F0EA] transition-colors cursor-pointer"
          >
            <Icon.Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </header>

      {/* Centered Conversation Column */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col">
        <div className="max-w-[760px] w-full mx-auto flex-1 flex flex-col">
          {/* Focused level banner when launched from NodeDetailPanel */}
          {focusedNode && (
            <div className="mb-6 flex items-center justify-between gap-3 px-4 py-2.5 rounded-md bg-[#15171A] border border-[#262930] border-l-2 border-l-[#E05A3A] text-[12.5px] text-[#9B9993]">
              <span className="min-w-0 truncate">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#E05A3A] mr-2">
                  Focus
                </span>
                <strong className="font-medium text-[#F2F0EA]">
                  {focusedRoadmap?.title} — {focusedNode.title}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setFocusedNodeId(null)}
                className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6C6A65] hover:text-[#F2F0EA] transition-colors cursor-pointer shrink-0"
              >
                Clear
              </button>
            </div>
          )}

          {messages.length === 0 ? (
            /* Welcome / Empty State */
            <div className="my-auto py-6 sm:py-10 space-y-8">
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                  How can I help you learn today?
                </h2>
                <p className="text-[14px] text-[#9B9993]">
                  Ask doubts, request practice questions, or generate a roadmap summary card.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {starterCards.map((card) => {
                  const IconComp = card.icon;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => sendPrompt(card.prompt)}
                      className="text-left p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] transition-colors cursor-pointer space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#F2F0EA]">
                        <IconComp className="w-4 h-4 text-[#E05A3A] shrink-0" />
                        <span>{card.title}</span>
                      </div>
                      <p className="text-[13px] text-[#9B9993] leading-relaxed">
                        {card.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Chat Messages */
            <div className="space-y-6">
              {messages.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] p-4 rounded-lg bg-[#1C1F24] border border-[#363A44] text-[14px] text-[#F2F0EA] leading-relaxed">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#6C6A65] mb-1">
                          {userDisplayLabel}
                        </div>
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="space-y-4">
                    {msg.content && (
                      <div className="p-4 rounded-lg bg-[#15171A] border border-[#262930] text-[14.5px] text-[#F2F0EA] leading-relaxed whitespace-pre-line">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#6C6A65] mb-1.5">
                          SkillPath AI Mentor
                        </div>
                        {msg.content}
                      </div>
                    )}

                    {msg.cardType === "roadmap_summary" && msg.cardData && (
                      <RoadmapSummaryCard
                        data={msg.cardData}
                        onQuizClick={(roadmapTitle, levelTitle) =>
                          sendPrompt(`Quiz me on ${levelTitle || roadmapTitle}`)
                        }
                      />
                    )}

                    {msg.cardType === "quiz" && msg.cardData && (
                      <QuizCard
                        data={msg.cardData}
                        onNextQuestion={(topicTitle) =>
                          sendPrompt(
                            `Give me the next quiz question on ${topicTitle}`
                          )
                        }
                      />
                    )}
                  </div>
                );
              })}

              {isSending && (
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-md bg-[#15171A] border border-[#262930] font-mono-tech text-[12px] text-[#9B9993]">
                  <span
                    className="w-3.5 h-3.5 rounded-full border-2 border-[#262930] border-t-[#E05A3A] animate-spin"
                    aria-hidden="true"
                  />
                  <span>Thinking...</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-[#D64545]/10 border border-[#D64545]/40 text-[13px] text-[#F2F0EA] flex items-start gap-2.5"
                >
                  <AlertCircleIcon className="w-4 h-4 text-[#D64545] shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Pinned Quick Chips + Composer */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-3 border-t border-[#262930] bg-[#0E0F11]">
        <div className="max-w-[760px] mx-auto space-y-2.5">
          {messages.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={isSending}
                  onClick={() => sendPrompt(chip.prompt)}
                  className="px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[12px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt();
            }}
            className="flex items-center gap-2 p-2 rounded-lg bg-[#15171A] border border-[#262930] focus-within:border-[#E05A3A] transition-colors"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a doubt, request practice questions, or ask for a summary..."
              className="flex-1 bg-transparent px-3 py-2 text-[13.5px] text-[#F2F0EA] placeholder:text-[#6C6A65] focus:outline-none"
            />
            <Button
              type="submit"
              size="md"
              disabled={!input.trim() || isSending}
            >
              <span>Send</span>
              <Icon.Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function MentorPage() {
  return (
    <DashboardLayout>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-[70vh] font-mono-tech text-[12px] text-[#9B9993]">
            Loading AI Mentor...
          </div>
        }
      >
        <MentorWorkspace />
      </Suspense>
    </DashboardLayout>
  );
}
