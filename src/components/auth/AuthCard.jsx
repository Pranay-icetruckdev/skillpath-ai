"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { LogoIcon } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/EditorialIcons";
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

  const switchMode = (nextIsLogin) => {
    setIsLogin(nextIsLogin);
    setError("");
    setSuccessMsg("");
  };

  if (user) {
    return (
      <div className="w-full max-w-[420px] mx-auto rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden">
        <div className="h-[2px] w-full bg-[#10B981]" />
        <div className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <LogoIcon size={40} />
          </div>
          <div className="font-mono-tech text-[10px] tracking-wider uppercase text-[#10B981] mb-2">
            SESSION ACTIVE
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#F2F0EA] mb-2">
            Already Signed In
          </h2>
          <p className="text-[13.5px] text-[#9B9993] mb-6 leading-relaxed">
            You are currently logged in as{" "}
            <span className="font-mono-tech text-[12.5px] text-[#F2F0EA] break-all">
              {user.email}
            </span>
          </p>
          <Button
            onClick={() => router.push("/dashboard")}
            className="w-full"
            size="lg"
          >
            Go to Dashboard
            <Icon.ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] mx-auto rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden">
      <div className="h-[2px] w-full bg-[#E05A3A]" />

      <div className="p-7 sm:p-8 space-y-6">
        {/* Header */}
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[10px] tracking-wider uppercase text-[#E05A3A]">
            {isLogin ? "WORKSPACE ACCESS" : "NEW WORKSPACE"}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F2F0EA]">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-[13.5px] text-[#9B9993]">
            {isLogin
              ? "Sign in to resume your structured learning paths."
              : "Set up your profile and map your first skill roadmap."}
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="grid grid-cols-2 p-1 rounded-md bg-[#0E0F11] border border-[#262930]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isLogin}
            onClick={() => switchMode(true)}
            className={`py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
              isLogin
                ? "bg-[#1C1F24] text-[#F2F0EA] border border-[#363A44]"
                : "text-[#9B9993] hover:text-[#F2F0EA] border border-transparent"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLogin}
            onClick={() => switchMode(false)}
            className={`py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
              !isLogin
                ? "bg-[#1C1F24] text-[#F2F0EA] border border-[#363A44]"
                : "text-[#9B9993] hover:text-[#F2F0EA] border border-transparent"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Feedback Alerts */}
        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-md bg-[#D64545]/10 border border-[#D64545]/30 text-[#F2F0EA] text-[12.5px] leading-relaxed flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 text-[#D64545] flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="p-3.5 rounded-md bg-[#10B981]/10 border border-[#10B981]/30 text-[#F2F0EA] text-[12.5px] leading-relaxed flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Email / Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-username"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#9B9993]"
                >
                  Username <span className="text-[#E05A3A]">*</span>
                </label>
                <div className="relative">
                  <span
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-tech text-[13px] text-[#6C6A65] pointer-events-none"
                    aria-hidden="true"
                  >
                    @
                  </span>
                  <input
                    id="auth-username"
                    name="username"
                    type="text"
                    required
                    autoComplete="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="your_handle"
                    className="w-full pl-8 pr-3.5 py-2.5 rounded-md bg-[#0E0F11] border border-[#262930] text-[14px] text-[#F2F0EA] placeholder:text-[#6C6A65] focus:outline-none focus:border-[#E05A3A] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-fullname"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#9B9993]"
                >
                  Full Name
                </label>
                <input
                  id="auth-fullname"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0F11] border border-[#262930] text-[14px] text-[#F2F0EA] placeholder:text-[#6C6A65] focus:outline-none focus:border-[#E05A3A] transition-colors"
                />
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="auth-email"
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#9B9993]"
            >
              Email Address <span className="text-[#E05A3A]">*</span>
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@domain.com"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0F11] border border-[#262930] text-[14px] text-[#F2F0EA] placeholder:text-[#6C6A65] focus:outline-none focus:border-[#E05A3A] transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="auth-password"
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#9B9993]"
            >
              Password <span className="text-[#E05A3A]">*</span>
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={formData.password}
              onChange={handleChange}
              placeholder={isLogin ? "••••••••" : "Minimum 6 characters"}
              className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0F11] border border-[#262930] text-[14px] text-[#F2F0EA] placeholder:text-[#6C6A65] focus:outline-none focus:border-[#E05A3A] transition-colors"
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-2"
            size="md"
            disabled={isLoading || isGoogleLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isLogin ? "Signing in..." : "Creating account..."}</span>
              </>
            ) : (
              <>
                <span>
                  {isLogin ? "Sign In to Workspace" : "Create Workspace Account"}
                </span>
                <Icon.ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center">
          <div className="flex-grow border-t border-[#262930]" />
          <span className="flex-shrink mx-3 font-mono-tech text-[10px] text-[#6C6A65] tracking-wider uppercase">
            Or continue with
          </span>
          <div className="flex-grow border-t border-[#262930]" />
        </div>

        {/* Google OAuth */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isLoading}
          className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-md bg-[#0E0F11] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[13px] font-medium text-[#F2F0EA] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGoogleLoading ? (
            <Loader2 className="w-4 h-4 text-[#E05A3A] animate-spin" />
          ) : (
            <Icon.Google className="w-4 h-4 text-[#9B9993]" />
          )}
          <span>Continue with Google</span>
        </button>

        {/* Mode Switch Footer */}
        <p className="text-center text-[12.5px] text-[#9B9993]">
          {isLogin ? "New to SkillPath AI?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => switchMode(!isLogin)}
            className="text-[#E05A3A] font-medium hover:underline cursor-pointer"
          >
            {isLogin ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
