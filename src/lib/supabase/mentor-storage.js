"use client";

import { getSupabaseBrowserClient } from "./client";

const LOCAL_SESSIONS_KEY = "skillpath_mentor_sessions_v1";

function readLocalSessions() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_SESSIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalSessions(sessions) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_SESSIONS_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore quota errors
  }
}

function isMissingTableError(error) {
  const code = error?.code || "";
  const msg = (error?.message || "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    msg.includes("does not exist") ||
    msg.includes("could not find the table")
  );
}

export async function listMentorSessions(userId) {
  const supabase = getSupabaseBrowserClient();
  if (!userId || !supabase) {
    return { sessions: readLocalSessions(), source: "local" };
  }

  const { data, error } = await supabase
    .from("mentor_sessions")
    .select("id, user_id, roadmap_id, title, created_at, updated_at")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(25);

  if (error) {
    if (isMissingTableError(error)) {
      return { sessions: readLocalSessions(), source: "local" };
    }
    console.warn("Failed to load mentor sessions from Supabase:", error.message);
    return { sessions: readLocalSessions(), source: "local" };
  }

  return { sessions: data || [], source: "supabase" };
}

export async function createMentorSession({ userId, roadmapId = null, title = "New Mentor Session" }) {
  const supabase = getSupabaseBrowserClient();
  const now = new Date().toISOString();

  if (!userId || !supabase) {
    const localSession = {
      id: `local-session-${Date.now()}`,
      user_id: userId || "guest",
      roadmap_id: roadmapId,
      title,
      created_at: now,
      updated_at: now,
      messages: [],
    };
    const all = [localSession, ...readLocalSessions()].slice(0, 25);
    writeLocalSessions(all);
    return { session: localSession, source: "local" };
  }

  const { data, error } = await supabase
    .from("mentor_sessions")
    .insert({
      user_id: userId,
      roadmap_id: roadmapId && roadmapId !== "all" ? String(roadmapId) : null,
      title: title.slice(0, 80),
      updated_at: now,
    })
    .select("id, user_id, roadmap_id, title, created_at, updated_at")
    .single();

  if (error) {
    const localSession = {
      id: `local-session-${Date.now()}`,
      user_id: userId,
      roadmap_id: roadmapId,
      title,
      created_at: now,
      updated_at: now,
      messages: [],
    };
    const all = [localSession, ...readLocalSessions()].slice(0, 25);
    writeLocalSessions(all);
    return { session: localSession, source: "local" };
  }

  return { session: data, source: "supabase" };
}

export async function fetchMentorMessages(sessionId, userId) {
  const supabase = getSupabaseBrowserClient();
  if (!sessionId) return [];

  if (String(sessionId).startsWith("local-session-") || !userId || !supabase) {
    const found = readLocalSessions().find((s) => s.id === sessionId);
    return Array.isArray(found?.messages) ? found.messages : [];
  }

  const { data, error } = await supabase
    .from("mentor_messages")
    .select("id, session_id, role, content, card_type, card_data, created_at")
    .eq("session_id", sessionId)
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    console.warn("Failed to fetch mentor messages:", error.message);
    return [];
  }

  return (data || []).map((m) => ({
    id: m.id,
    role: m.role,
    content: m.content,
    cardType: m.card_type || null,
    cardData: m.card_data || null,
    createdAt: m.created_at,
  }));
}

export async function appendMentorMessages({ sessionId, userId, newTitle, messagesToAdd }) {
  const supabase = getSupabaseBrowserClient();
  const now = new Date().toISOString();

  if (String(sessionId).startsWith("local-session-") || !userId || !supabase) {
    const all = readLocalSessions();
    const updated = all.map((s) => {
      if (s.id !== sessionId) return s;
      return {
        ...s,
        title: newTitle ? newTitle.slice(0, 80) : s.title,
        updated_at: now,
        messages: [...(s.messages || []), ...messagesToAdd],
      };
    });
    writeLocalSessions(updated);
    return;
  }

  const rows = messagesToAdd.map((m) => ({
    session_id: sessionId,
    user_id: userId,
    role: m.role,
    content: m.content,
    card_type: m.cardType || null,
    card_data: m.cardData || null,
  }));

  const { error: msgError } = await supabase.from("mentor_messages").insert(rows);
  if (msgError) {
    console.warn("Failed saving mentor messages to Supabase:", msgError.message);
  }

  const sessionUpdate = { updated_at: now };
  if (newTitle) sessionUpdate.title = newTitle.slice(0, 80);

  await supabase
    .from("mentor_sessions")
    .update(sessionUpdate)
    .eq("id", sessionId)
    .eq("user_id", userId);
}

export async function deleteMentorSession(sessionId, userId) {
  const supabase = getSupabaseBrowserClient();
  if (!sessionId) return;

  if (String(sessionId).startsWith("local-session-") || !userId || !supabase) {
    const remaining = readLocalSessions().filter((s) => s.id !== sessionId);
    writeLocalSessions(remaining);
    return;
  }

  await supabase
    .from("mentor_sessions")
    .delete()
    .eq("id", sessionId)
    .eq("user_id", userId);
}
