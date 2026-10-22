"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  User,
  Mail,
  Briefcase,
  GraduationCap,
  Sparkles,
  BookOpen,
  Clock,
  Code2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Plus,
  X,
  Target,
  Flame,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function ProfilePage() {
  const { user, profile, updateProfile } = useAuth();
  const { roadmaps, stats } = useRoadmaps();

  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    profession: "",
    studentStatus: "",
    learningStyle: "mixed",
    weeklyHours: 5,
    learningGoals: "",
  });

  const [interests, setInterests] = useState([]);
  const [interestInput, setInterestInput] = useState("");

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(() => {
      if (!isMounted) return;

      if (profile) {
        setFormData({
          username: profile.username || "",
          fullName: profile.full_name || "",
          profession: profile.profession || "",
          studentStatus: profile.student_status || "",
          learningStyle: profile.learning_style || "mixed",
          weeklyHours: profile.weekly_hours || 5,
          learningGoals: profile.learning_goals || "",
        });
        setInterests(profile.areas_of_interest || []);
        setSkills(profile.current_skills || []);
      } else if (user) {
        const emailUsername = user.email?.split("@")[0] || "";
        setFormData((prev) => ({
          ...prev,
          username: user.user_metadata?.username || emailUsername,
          fullName: user.user_metadata?.full_name || user.user_metadata?.name || emailUsername,
        }));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [profile, user]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const addInterest = (interestToAdd) => {
    const val = (interestToAdd || interestInput).trim();
    if (val && !interests.includes(val)) {
      setInterests((prev) => [...prev, val]);
      setInterestInput("");
    }
  };

  const removeInterest = (item) => {
    setInterests((prev) => prev.filter((i) => i !== item));
  };

  const addSkill = (skillToAdd) => {
    const val = (skillToAdd || skillInput).trim();
    if (val && !skills.includes(val)) {
      setSkills((prev) => [...prev, val]);
      setSkillInput("");
    }
  };

  const removeSkill = (item) => {
    setSkills((prev) => prev.filter((s) => s !== item));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const cleanUsername = formData.username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");

      await updateProfile({
        username: cleanUsername,
        full_name: formData.fullName.trim(),
        profession: formData.profession,
        student_status: formData.studentStatus,
        learning_style: formData.learningStyle,
        weekly_hours: Number(formData.weeklyHours),
        areas_of_interest: interests,
        current_skills: skills,
        learning_goals: formData.learningGoals.trim(),
      });

      setStatusMessage({
        type: "success",
        text: "Profile and AI roadmap preferences saved successfully!",
      });

      setTimeout(() => {
        setStatusMessage({ type: "", text: "" });
      }, 4000);
    } catch (err) {
      console.error(err);
      setStatusMessage({
        type: "error",
        text: err?.message || "Failed to update profile. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const popularInterests = [
    "Web Development",
    "Artificial Intelligence",
    "Data Science",
    "Mobile Apps",
    "Cloud & DevOps",
    "UI/UX Design",
    "Cybersecurity",
    "System Design",
  ];

  const popularSkills = [
    "JavaScript",
    "Python",
    "React",
    "HTML & CSS",
    "Node.js",
    "Git / GitHub",
    "SQL",
    "TypeScript",
  ];

  const initialLetter = (
    formData.fullName?.[0] ||
    formData.username?.[0] ||
    user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
        {/* Header Profile Card */}
        <div className="rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 lg:p-8 mb-8 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
            }}
          />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] flex items-center justify-center font-display text-2xl font-bold text-white shadow-[var(--shadow-glow-primary)] flex-shrink-0">
              {initialLetter}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {formData.fullName || "Your Profile"}
                </h1>
                {formData.username && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--accent-primary)] w-fit mx-auto sm:mx-0">
                    @{formData.username}
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {user?.email || "Connected via Supabase"}
              </p>

              {/* Stats badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {profile?.streak ?? 1}{" "}
                    {(profile?.streak ?? 1) === 1 ? "Day" : "Days"}
                  </span>{" "}
                  Streak
                </div>
                <div className="w-px h-4 bg-[var(--border-subtle)]" />
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {roadmaps.length}
                  </span>{" "}
                  {roadmaps.length === 1 ? "Roadmap" : "Roadmaps"}
                </div>
                <div className="w-px h-4 bg-[var(--border-subtle)]" />
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <Sparkles className="w-4 h-4 text-[var(--accent-secondary)]" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {Math.max(
                      stats?.topicsCompleted ?? 0,
                      profile?.topics_completed ?? 0
                    )}
                  </span>{" "}
                  Topics Completed
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Alert */}
        {statusMessage.text && (
          <div
            className={`mb-6 p-4 rounded-[var(--radius-md)] text-sm flex items-start gap-3 ${
              statusMessage.type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Information */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
              <User className="w-4 h-4 text-[var(--accent-primary)]" />
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Basic Account Information
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 block">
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
                    placeholder="learner_username"
                    className="w-full pl-8 pr-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  />
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-1">
                  Unique handle used for your profile and shared paths
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 block">
                  Full Name
                </label>
                <input
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Alex Rivers"
                  className="w-full px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 block">
                  Email Address
                </label>
                <div className="flex items-center gap-2 px-3.5 py-2 bg-[var(--bg-tertiary)]/60 border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-secondary)]">
                  <Mail className="w-4 h-4 text-[var(--text-tertiary)]" />
                  <span>{user?.email || "No email on record"}</span>
                  <span className="ml-auto text-[10px] uppercase font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Personalization Engine (AI Optimization) */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 relative">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-[var(--border-subtle)]">
              <Sparkles className="w-4 h-4 text-[var(--accent-secondary)]" />
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  AI Personalization Engine
                </h2>
                <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                  Information here helps SkillPath AI build fine-tuned, custom roadmaps adapted to your background.
                </p>
              </div>
            </div>

            <div className="space-y-6 mt-5">
              {/* Profession / Role & Student Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    Current Profession / Occupation
                  </label>
                  <select
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  >
                    <option value="">Select your occupation...</option>
                    <option value="student">Student (High School / University)</option>
                    <option value="software_engineer">Software Engineer / Developer</option>
                    <option value="product_designer">Product / UI/UX Designer</option>
                    <option value="data_professional">Data Scientist / Analyst</option>
                    <option value="product_manager">Product Manager</option>
                    <option value="career_switcher">Career Switcher</option>
                    <option value="hobbyist">Hobbyist / Self-Learner</option>
                    <option value="other">Other Professional</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    Academic / Career Level
                  </label>
                  <select
                    name="studentStatus"
                    value={formData.studentStatus}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  >
                    <option value="">Select level...</option>
                    <option value="beginner_learner">Absolute Beginner</option>
                    <option value="high_school">High School</option>
                    <option value="undergraduate">College / University Undergraduate</option>
                    <option value="postgraduate">Postgraduate / Masters</option>
                    <option value="early_career">Early Career (0-2 years)</option>
                    <option value="mid_senior">Mid to Senior Professional (3+ years)</option>
                  </select>
                </div>
              </div>

              {/* Learning Style & Weekly Commitment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    Preferred Learning Style
                  </label>
                  <select
                    name="learningStyle"
                    value={formData.learningStyle}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  >
                    <option value="mixed">Mixed & Balanced (Recommended)</option>
                    <option value="hands-on">Hands-on Coding & Exercises</option>
                    <option value="video">Visual & Video Tutorials</option>
                    <option value="reading">Documentation & Deep Reading</option>
                    <option value="projects">Project-Based Building</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    Weekly Learning Hours:{" "}
                    <span className="text-[var(--accent-primary)] font-bold">
                      {formData.weeklyHours} hrs/week
                    </span>
                  </label>
                  <input
                    type="range"
                    name="weeklyHours"
                    min="1"
                    max="40"
                    step="1"
                    value={formData.weeklyHours}
                    onChange={handleChange}
                    className="w-full accent-[var(--accent-primary)] cursor-pointer mt-2"
                  />
                  <div className="flex justify-between text-[10px] text-[var(--text-tertiary)] mt-1">
                    <span>Casual (1h)</span>
                    <span>Steady (10h)</span>
                    <span>Intensive (40h)</span>
                  </div>
                </div>
              </div>

              {/* Areas of Interest */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center justify-between">
                  <span>Areas of Interest & Passions</span>
                  <span className="text-[10px] text-[var(--text-tertiary)]">
                    {interests.length} selected
                  </span>
                </label>

                {/* Chips */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {interests.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 text-xs font-medium text-[var(--accent-primary)]"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => removeInterest(item)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                {/* Input to add */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={interestInput}
                    onChange={(e) => setInterestInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addInterest();
                      }
                    }}
                    placeholder="Type an interest (e.g. Next.js, Robotics, Chess)..."
                    className="flex-1 px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => addInterest()}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </Button>
                </div>

                {/* Suggestions */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  <span className="text-[11px] text-[var(--text-tertiary)] mr-1">
                    Suggestions:
                  </span>
                  {popularInterests
                    .filter((i) => !interests.includes(i))
                    .slice(0, 5)
                    .map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => addInterest(item)}
                        className="text-[11px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                      >
                        + {item}
                      </button>
                    ))}
                </div>
              </div>

              {/* Current Skills Learned */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                    Current Skills Already Learned
                  </span>
                  <span className="text-[10px] text-[var(--text-tertiary)]">
                    {skills.length} skills
                  </span>
                </label>

                {/* Chips */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {skills.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => removeSkill(item)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                {/* Input to add */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Type a skill you know (e.g. Python, Figma, Tailwind)..."
                    className="flex-1 px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => addSkill()}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </Button>
                </div>

                {/* Suggestions */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  <span className="text-[11px] text-[var(--text-tertiary)] mr-1">
                    Suggestions:
                  </span>
                  {popularSkills
                    .filter((s) => !skills.includes(s))
                    .slice(0, 6)
                    .map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => addSkill(item)}
                        className="text-[11px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                      >
                        + {item}
                      </button>
                    ))}
                </div>
              </div>

              {/* Primary Goals */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  Primary Learning Goals & Notes
                </label>
                <textarea
                  name="learningGoals"
                  rows={3}
                  value={formData.learningGoals}
                  onChange={handleChange}
                  placeholder="e.g. Preparing for an upcoming junior full-stack developer role, or learning how to train local LLMs from scratch."
                  className="w-full px-3.5 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <Button
              type="submit"
              size="lg"
              disabled={isSaving}
              className="min-w-[180px]"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving Preferences...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Save Profile & Preferences
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
