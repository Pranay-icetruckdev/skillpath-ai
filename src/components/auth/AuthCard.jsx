"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2, AlertCircle, CheckCircle2, User, Mail, Lock } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/lib/supabase/auth-context";

export default function AuthCard() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { signInWithEmail, signUpWithEmail, signInWithGoogle, user } = useAuth();
  const router = useRouter();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleLoading(true);
    try {
      await signInWithGoogle();
      // Google redirect takes over
    } catch (err) {
      console.error(err);
      const msg = err?.message || "";
      if (
        msg.toLowerCase().includes("provider is not enabled") ||
        msg.toLowerCase().includes("unsupported provider") ||
        msg.toLowerCase().includes("validation_failed")
      ) {
        setError(
          "Google Login requires configuring Google OAuth in your Supabase Dashboard (Authentication -> Providers -> Google). In the meantime, you can Sign Up with Email instantly below!"
        );
      } else {
        setError(msg || "Failed to initialize Google sign in");
      }
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setIsLoading(true);

    try {
      if (isLogin) {
        if (!formData.email || !formData.password) {
          throw new Error("Please enter both email and password.");
        }
        await signInWithEmail({
          email: formData.email.trim(),
          password: formData.password,
        });
        router.push("/dashboard");
      } else {
        if (!formData.username?.trim()) {
          throw new Error("Username is required.");
        }
        if (formData.username.trim().length < 3) {
          throw new Error("Username must be at least 3 characters.");
        }
        if (!formData.email?.trim() || !formData.password) {
          throw new Error("Please fill in all required fields.");
        }
        if (formData.password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }

        const res = await signUpWithEmail({
          email: formData.email.trim(),
          password: formData.password,
          username: formData.username.trim(),
          fullName: formData.fullName.trim() || formData.username.trim(),
        });

        // Check if confirmation email is required
        if (res?.session) {
          setSuccessMsg("Account created successfully! Redirecting...");
          setTimeout(() => router.push("/dashboard"), 1000);
        } else {
          setSuccessMsg(
            "Account created! Please check your email inbox to confirm your account."
          );
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError(err?.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (user) {
    return (
      <div className="w-full max-w-[420px] mx-auto text-center p-8 rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-[var(--shadow-elevated)]">
        <div className="w-12 h-12 mx-auto rounded-full bg-[var(--accent-muted)] flex items-center justify-center mb-4">
          <Sparkles className="w-6 h-6 text-[var(--accent-primary)]" />
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
          Already Signed In
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          You are currently logged in as{" "}
          <span className="font-semibold text-[var(--text-primary)]">
            {user.email}
          </span>
        </p>
        <Button onClick={() => router.push("/dashboard")} className="w-full" size="lg">
          Go to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] mx-auto">
      <div className="rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-8 shadow-[var(--shadow-elevated)] relative overflow-hidden">
        {/* Subtle top accent gradient */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
          }}
        />

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-[var(--radius-md)] bg-[var(--accent-primary)] flex items-center justify-center shadow-[var(--shadow-glow-primary)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-[var(--text-primary)]">
              SkillPath<span className="text-[var(--accent-primary)]"> AI</span>
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
            {isLogin ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {isLogin
              ? "Continue your personalized learning journey"
              : "Set up your profile and start learning"}
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex p-1 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] mb-6">
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setError("");
              setSuccessMsg("");
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-[var(--radius-sm)] transition-all cursor-pointer ${
              !isLogin
                ? "bg-[var(--accent-primary)] text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Sign Up (New)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setError("");
              setSuccessMsg("");
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-[var(--radius-sm)] transition-all cursor-pointer ${
              isLogin
                ? "bg-[var(--accent-primary)] text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="mb-5 p-3.5 rounded-[var(--radius-md)] bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3.5 rounded-[var(--radius-md)] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isLoading}
          className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-elevated)] hover:border-[var(--border-medium)] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mb-5 shadow-sm"
        >
          {isGoogleLoading ? (
            <Loader2 className="w-4 h-4 text-[var(--accent-primary)] animate-spin" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                fill="#4285F4"
              />
              <path
                d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                fill="#34A853"
              />
              <path
                d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
                fill="#FBBC05"
              />
              <path
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
                fill="#EA4335"
              />
            </svg>
          )}
          <span>Continue with Google</span>
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex-1 h-px bg-[var(--border-subtle)]" />
          <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">
            or with email
          </span>
          <div className="flex-1 h-px bg-[var(--border-subtle)]" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {!isLogin && (
            <>
              <div>
                <label className="text-xs font-medium text-[var(--text-secondary)] mb-1 block">
                  Username <span className="text-[var(--accent-primary)]">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-[var(--text-tertiary)] text-sm">@</span>
                  <input
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="alex_dev"
                    className="w-full pl-8 pr-4 py-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[var(--text-secondary)] mb-1 block">
                  Full Name
                </label>
                <input
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Alex Rivers"
                  className="w-full px-3.5 py-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                />
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)] mb-1 block">
              Email Address <span className="text-[var(--accent-primary)]">*</span>
            </label>
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@domain.com"
              className="w-full px-3.5 py-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)] mb-1 block">
              Password <span className="text-[var(--accent-primary)]">*</span>
            </label>
            <input
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder={isLogin ? "••••••••" : "Minimum 6 characters"}
              className="w-full px-3.5 py-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-2"
            size="md"
            disabled={isLoading || isGoogleLoading}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isLogin ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </Button>
        </form>

        {/* Toggle */}
        <p className="text-center text-xs text-[var(--text-secondary)] mt-5">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setSuccessMsg("");
            }}
            className="text-[var(--accent-primary)] font-medium hover:underline cursor-pointer ml-1"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
