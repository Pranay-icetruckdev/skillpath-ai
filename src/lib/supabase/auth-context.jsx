"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "./client";

const AuthContext = createContext({
  user: null,
  profile: null,
  session: null,
  loading: true,
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  signInWithGoogle: async () => {},
  signOut: async () => {},
  updateProfile: async () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const supabase = getSupabaseBrowserClient();

  const fetchProfile = useCallback(async (userId, userMetadata = {}, userEmail = "") => {
    if (!userId || !supabase) return null;

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching profile:", error);
      }

      if (data) {
        setProfile(data);
        return data;
      }

      // If no profile exists yet, create one from user details
      const defaultUsername =
        userMetadata?.username ||
        (userEmail ? userEmail.split("@")[0] : `learner_${userId.slice(0, 5)}`);
      const defaultFullName =
        userMetadata?.full_name || userMetadata?.name || defaultUsername;
      const defaultAvatar =
        userMetadata?.avatar_url || userMetadata?.picture || "";

      const newProfile = {
        id: userId,
        email: userEmail,
        username: defaultUsername,
        full_name: defaultFullName,
        avatar_url: defaultAvatar,
        profession: "",
        student_status: "",
        learning_style: "mixed",
        weekly_hours: 5,
        areas_of_interest: [],
        current_skills: [],
        learning_goals: "",
        streak: 1,
        topics_completed: 0,
        learning_time_minutes: 0,
      };

      const { data: inserted, error: insertError } = await supabase
        .from("profiles")
        .upsert(newProfile, { onConflict: "id" })
        .select()
        .single();

      if (insertError) {
        console.error("Error creating initial profile:", insertError);
        setProfile(newProfile);
        return newProfile;
      }

      setProfile(inserted);
      return inserted;
    } catch (err) {
      console.error("Exception fetching profile:", err);
      return null;
    }
  }, [supabase]);

  useEffect(() => {
    let isMounted = true;

    async function initSession() {
      if (!supabase) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (isMounted) {
          setSession(currentSession);
          setUser(currentSession?.user ?? null);
          if (currentSession?.user) {
            await fetchProfile(
              currentSession.user.id,
              currentSession.user.user_metadata,
              currentSession.user.email
            );
          }
        }
      } catch (e) {
        console.error("Auth initialization error:", e);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    initSession();

    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      const currentUser = newSession?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        await fetchProfile(
          currentUser.id,
          currentUser.user_metadata,
          currentUser.email
        );
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [supabase, fetchProfile]);

  const signUpWithEmail = async ({ email, password, username, fullName }) => {
    if (!supabase) throw new Error("Supabase is not configured.");

    const cleanUsername = username?.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
        data: {
          username: cleanUsername,
          full_name: fullName?.trim() || cleanUsername,
          name: fullName?.trim() || cleanUsername,
        },
      },
    });

    if (error) throw error;

    let sessionResult = data?.session;

    // If no session was returned by signUp, automatically log in
    if (!sessionResult && data?.user) {
      try {
        const loginRes = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (loginRes.data?.session) {
          sessionResult = loginRes.data.session;
          data.session = sessionResult;
        }
      } catch (loginErr) {
        console.warn("Auto-login attempt:", loginErr);
      }
    }

    if (data?.user) {
      // Upsert profile immediately
      await fetchProfile(
        data.user.id,
        {
          username: cleanUsername,
          full_name: fullName?.trim() || cleanUsername,
        },
        email
      );
    }

    return data;
  };

  const signInWithEmail = async ({ email, password }) => {
    if (!supabase) throw new Error("Supabase is not configured.");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    if (data?.user) {
      await fetchProfile(data.user.id, data.user.user_metadata, data.user.email);
    }

    return data;
  };

  const signInWithGoogle = async () => {
    if (!supabase) throw new Error("Supabase is not configured.");

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const redirectTo = `${origin}/auth/callback?next=/dashboard`;

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    if (!supabase) return;

    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("Sign out error:", err);
    } finally {
      setUser(null);
      setProfile(null);
      setSession(null);
      router.push("/");
    }
  };

  const updateProfile = async (updates) => {
    if (!user || !supabase) throw new Error("No authenticated user.");

    const payload = {
      ...updates,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("profiles")
      .update(payload)
      .eq("id", user.id)
      .select()
      .single();

    if (error) throw error;

    setProfile(data);
    return data;
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id, user.user_metadata, user.email);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        loading,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        signOut,
        updateProfile,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
