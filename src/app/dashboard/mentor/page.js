"use client";

import { Suspense, useState, useEffect, useRef, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Plus,
  History,
  Trash2,
  Loader2,
  BookOpen,
  HelpCircle,
  Dumbbell,
  CheckCircle2,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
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
    return (focusedRoadmap.nodes || []).find((n) => n.id === focusedNodeId) || null;
  }, [focusedRoadmap, focusedNodeId]);

  const topicsCompleted = Math.max(
    stats?.topicsCompleted ?? 0,
    profile?.topics_completed ?? 0
  );
  const streak = Math.max(profile?.streak ?? 1, topicsCompleted > 0 ? 1 : 0);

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
      icon: BookOpen,
      prompt: focusedRoadmap
        ? `Summarize my progress on ${focusedRoadmap.title}`
        : "Summarize my current roadmap progress",
    },
    {
      title: "Clear a Doubt",
      desc: "Explain any concept using skills you already know.",
      icon: HelpCircle,
      prompt: focusedNode
        ? `Explain ${focusedNode.title} clearly with examples`
        : "Explain the current level I am learning in simple terms",
    },
    {
      title: "Practice Questions",
      desc: "Get targeted drills tailored to your goals.",
      icon: Dumbbell,
      prompt: focusedNode
        ? `Give me 2 practice questions for ${focusedNode.title}`
        : "Give me 2 practice questions for my current level",
    },
    {
      title: "Quiz Me",
      desc: "Take a quick multiple-choice mastery check.",
      icon: CheckCircle2,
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
    <div className="flex flex-col h-[calc(100vh-5rem)] lg:h-screen bg-[var(--bg-primary)]">
      {/* Minimal Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 lg:px-8 h-auto min-h-[68px] py-3 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="font-display text-xl font-bold text-[var(--text-primary)]">
            AI Mentor
          </h1>
          <span className="text-xs text-[var(--text-tertiary)]">
            {roadmaps.length} {roadmaps.length === 1 ? "roadmap" : "roadmaps"} synced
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
            className="px-3 py-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-medium)] text-xs font-medium text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer max-w-[180px]"
          >
            <option value="all">All Roadmaps</option>
            {roadmaps.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>

          {/* Saved Chats Dropdown */}
          <div className="relative" ref={historyRef}>
            <button
              type="button"
              onClick={() => setShowHistoryMenu((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] border border-[var(--border-medium)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer"
            >
              <History className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Saved</span>
              {sessions.length > 0 && (
                <span className="text-[var(--text-tertiary)]">({sessions.length})</span>
              )}
            </button>

            {showHistoryMenu && (
              <div className="absolute right-0 mt-2 w-72 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-medium)] shadow-[var(--shadow-elevated)] z-30 overflow-hidden">
                <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)]">
                  Saved Conversations
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-[var(--border-subtle)]">
                  {sessions.length > 0 ? (
                    sessions.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => handleSelectSession(s)}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[var(--text-primary)] truncate">
                            {s.title || "Mentor Session"}
                          </p>
                          <p className="text-[11px] text-[var(--text-tertiary)]">
                            {new Date(s.updated_at || s.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSession(s.id, e)}
                          title="Delete conversation"
                          className="p-1 rounded text-[var(--text-tertiary)] hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-center text-xs text-[var(--text-tertiary)]">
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
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] border border-[var(--border-medium)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </header>

      {/* Centered Conversation Column */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-[760px] mx-auto">
          {/* Focused level indicator when launched from NodeDetailPanel */}
          {focusedNode && (
            <div className="mb-6 flex items-center justify-between gap-3 px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              <span>
                Focused on:{" "}
                <strong className="text-[var(--text-primary)]">
                  {focusedRoadmap?.title} — {focusedNode.title}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setFocusedNodeId(null)}
                className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          {messages.length === 0 ? (
            /* Welcome / Empty State */
            <div className="py-10 sm:py-16">
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                  How can I help you learn today?
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Ask doubts, request practice questions, or generate a roadmap summary card.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {starterCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => sendPrompt(card.prompt)}
                      className="p-5 rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] hover:bg-[var(--bg-elevated)] text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon className="w-4 h-4 text-[var(--accent-primary)]" />
                        <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {card.title}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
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
                      <div className="max-w-[85%] px-4 py-3 rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] leading-relaxed">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="space-y-4">
                    {msg.content && (
                      <div className="text-[15px] text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                        {msg.content}
                      </div>
                    )}

                    {msg.cardType === "roadmap_summary" && msg.cardData && (
                      <RoadmapSummaryCard
                        data={msg.cardData}
                        onQuizClick={(roadmapTitle, levelTitle) =>
                          sendPrompt(
                            `Quiz me on ${levelTitle || roadmapTitle}`
                          )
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
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)]" />
                  <span>Thinking...</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3.5 rounded-[var(--radius-md)] bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                  {errorMsg}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Quick Chips + Composer */}
      <div className="px-4 pb-5 pt-2">
        <div className="max-w-[760px] mx-auto space-y-3">
          {messages.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={isSending}
                  onClick={() => sendPrompt(chip.prompt)}
                  className="px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-medium)] transition-colors cursor-pointer disabled:opacity-50"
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
            className="flex items-center gap-3 p-2 pl-4 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-medium)] focus-within:border-[var(--accent-primary)] transition-colors"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a doubt, request practice questions, or ask for a summary..."
              className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
            />
            <Button
              type="submit"
              size="md"
              disabled={!input.trim() || isSending}
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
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
          <div className="flex items-center justify-center h-[70vh] text-sm text-[var(--text-secondary)]">
            Loading AI Mentor...
          </div>
        }
      >
        <MentorWorkspace />
      </Suspense>
    </DashboardLayout>
  );
}
