"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

function Spinner({ className = "w-4 h-4" }) {
  return (
    <svg
      className={`${className} animate-spin`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className = "w-3 h-3" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <path d="M4 4L12 12M12 4L4 12" strokeLinecap="round" />
    </svg>
  );
}

function AlertIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5V10.5" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

const POPULAR_INTERESTS = [
  "Web Development",
  "Artificial Intelligence",
  "Data Science",
  "Mobile Apps",
  "Cloud & DevOps",
  "UI/UX Design",
  "Cybersecurity",
  "System Design",
];

const POPULAR_SKILLS = [
  "JavaScript",
  "Python",
  "React",
  "HTML & CSS",
  "Node.js",
  "Git / GitHub",
  "SQL",
  "TypeScript",
];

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
          fullName:
            user.user_metadata?.full_name ||
            user.user_metadata?.name ||
            emailUsername,
        }));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [profile, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "weeklyHours" ? Number(value) : value,
    }));
  };

  const addInterest = (interestToAdd) => {
    const val = (interestToAdd ?? interestInput).trim();
    if (val && !interests.includes(val)) {
      setInterests((prev) => [...prev, val]);
    }
    if (interestToAdd === undefined) {
      setInterestInput("");
    }
  };

  const removeInterest = (item) => {
    setInterests((prev) => prev.filter((i) => i !== item));
  };

  const addSkill = (skillToAdd) => {
    const val = (skillToAdd ?? skillInput).trim();
    if (val && !skills.includes(val)) {
      setSkills((prev) => [...prev, val]);
    }
    if (skillToAdd === undefined) {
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
      const cleanUsername = formData.username
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "");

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

  const initialLetter = (
    formData.fullName?.[0] ||
    formData.username?.[0] ||
    user?.email?.[0] ||
    "U"
  ).toUpperCase();

  const streakCount = profile?.streak ?? 1;
  const completedTopicsCount = Math.max(
    stats?.topicsCompleted ?? 0,
    profile?.topics_completed ?? 0
  );

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-10 space-y-6">
        {/* Top Profile Header Card */}
        <div className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
          <div className="h-[2px] w-full bg-[#E05A3A]" />
          <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#E05A3A] text-[#0E0F11] text-2xl font-bold flex items-center justify-center shrink-0">
              {initialLetter}
            </div>

            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl font-bold text-[#F2F0EA] truncate">
                  {formData.fullName || "Your Profile"}
                </h1>
                {formData.username && (
                  <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[#E05A3A]">
                    @{formData.username}
                  </span>
                )}
              </div>

              <div className="text-[13px] text-[#9B9993] truncate">
                {user?.email || "Connected via Supabase"}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono-tech text-[11.5px] text-[#9B9993]">
                <span className="inline-flex items-center gap-1.5">
                  <Icon.Flame className="w-3.5 h-3.5 text-[#D4A14A]" />
                  <strong className="text-[#F2F0EA]">
                    {streakCount} {streakCount === 1 ? "Day" : "Days"}
                  </strong>{" "}
                  Streak
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon.Book className="w-3.5 h-3.5 text-[#10B981]" />
                  <strong className="text-[#F2F0EA]">{roadmaps.length}</strong>{" "}
                  {roadmaps.length === 1 ? "Roadmap" : "Roadmaps"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon.CheckCircle className="w-3.5 h-3.5 text-[#E05A3A]" />
                  <strong className="text-[#F2F0EA]">
                    {completedTopicsCount}
                  </strong>{" "}
                  Topics Completed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Alert Banner */}
        {statusMessage.text && (
          <div
            role="alert"
            className={`p-4 rounded-md text-[13px] flex items-start gap-3 border ${
              statusMessage.type === "success"
                ? "bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]"
                : "bg-[#D64545]/10 border-[#D64545]/35 text-[#D64545]"
            }`}
          >
            {statusMessage.type === "success" ? (
              <Icon.CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertIcon className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card 1: Basic Account Information */}
          <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-5">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
              <Icon.Profile className="w-4 h-4 text-[#E05A3A]" />
              <h2>Basic Account Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#262930]">
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-username"
                  className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                >
                  USERNAME <span className="text-[#E05A3A]">*</span>
                </label>
                <div className="flex items-center px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] focus-within:border-[#E05A3A] transition-colors text-[13.5px]">
                  <span className="text-[#6C6A65] mr-1.5 select-none">@</span>
                  <input
                    id="profile-username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="learner_username"
                    className="bg-transparent text-[#F2F0EA] placeholder:text-[#6C6A65] outline-none w-full"
                  />
                </div>
                <p className="text-[11px] text-[#6C6A65]">
                  Unique handle used for your profile and shared paths
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-fullname"
                  className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                >
                  FULL NAME
                </label>
                <input
                  id="profile-fullname"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px] text-[#F2F0EA] placeholder:text-[#6C6A65] outline-none focus:border-[#E05A3A] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider">
                EMAIL ADDRESS
              </span>
              <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930]">
                <div className="flex items-center gap-2 text-[13.5px] text-[#9B9993] min-w-0">
                  <Icon.Mail className="w-4 h-4 text-[#6C6A65] shrink-0" />
                  <span className="truncate">
                    {user?.email || "No email on record"}
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] shrink-0">
                  VERIFIED
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: AI Personalization Engine */}
          <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
                <Icon.Cpu className="w-4 h-4 text-[#E05A3A]" />
                <h2>AI Personalization Engine</h2>
              </div>
              <p className="text-[12.5px] text-[#9B9993] mt-1">
                Information here helps SkillPath AI build fine-tuned, custom
                roadmaps adapted to your background.
              </p>
            </div>

            <div className="pt-5 border-t border-[#262930] space-y-6">
              {/* Row 1: Profession & Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-profession"
                    className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                  >
                    <Icon.Briefcase className="w-3.5 h-3.5 text-[#E05A3A]" />
                    CURRENT PROFESSION / OCCUPATION
                  </label>
                  <select
                    id="profile-profession"
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] text-[13.5px] text-[#F2F0EA] outline-none transition-colors"
                  >
                    <option value="">Select your occupation...</option>
                    <option value="student">
                      Student (High School / University)
                    </option>
                    <option value="software_engineer">
                      Software Engineer / Developer
                    </option>
                    <option value="product_designer">
                      Product / UI/UX Designer
                    </option>
                    <option value="data_professional">
                      Data Scientist / Analyst
                    </option>
                    <option value="product_manager">Product Manager</option>
                    <option value="career_switcher">Career Switcher</option>
                    <option value="hobbyist">Hobbyist / Self-Learner</option>
                    <option value="other">Other Professional</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-level"
                    className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                  >
                    <Icon.Cap className="w-3.5 h-3.5 text-[#E05A3A]" />
                    ACADEMIC / CAREER LEVEL
                  </label>
                  <select
                    id="profile-level"
                    name="studentStatus"
                    value={formData.studentStatus}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] text-[13.5px] text-[#F2F0EA] outline-none transition-colors"
                  >
                    <option value="">Select level...</option>
                    <option value="beginner_learner">Absolute Beginner</option>
                    <option value="high_school">High School</option>
                    <option value="undergraduate">
                      College / University Undergraduate
                    </option>
                    <option value="postgraduate">
                      Postgraduate / Masters
                    </option>
                    <option value="early_career">
                      Early Career (0-2 years)
                    </option>
                    <option value="mid_senior">
                      Mid to Senior Professional (3+ years)
                    </option>
                  </select>
                </div>
              </div>

              {/* Row 2: Learning Style & Weekly Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-style"
                    className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                  >
                    <Icon.Book className="w-3.5 h-3.5 text-[#E05A3A]" />
                    PREFERRED LEARNING STYLE
                  </label>
                  <select
                    id="profile-style"
                    name="learningStyle"
                    value={formData.learningStyle}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] text-[13.5px] text-[#F2F0EA] outline-none transition-colors"
                  >
                    <option value="mixed">
                      Mixed &amp; Balanced (Recommended)
                    </option>
                    <option value="hands-on">
                      Hands-on Coding &amp; Exercises
                    </option>
                    <option value="video">Visual &amp; Video Tutorials</option>
                    <option value="reading">
                      Documentation &amp; Deep Reading
                    </option>
                    <option value="projects">Project-Based Building</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10.5px] uppercase tracking-wider">
                    <label
                      htmlFor="profile-hours"
                      className="flex items-center gap-1.5 text-[#9B9993]"
                    >
                      <Icon.Clock className="w-3.5 h-3.5 text-[#E05A3A]" />
                      WEEKLY LEARNING HOURS:
                    </label>
                    <span className="text-[#E05A3A] font-semibold shrink-0">
                      {formData.weeklyHours} HRS/WEEK
                    </span>
                  </div>
                  <input
                    id="profile-hours"
                    type="range"
                    name="weeklyHours"
                    min={1}
                    max={40}
                    step={1}
                    value={formData.weeklyHours}
                    onChange={handleChange}
                    className="w-full editorial-slider"
                  />
                  <div className="flex justify-between font-mono-tech text-[10px] text-[#6C6A65]">
                    <span>Casual (1h)</span>
                    <span>Steady (10h)</span>
                    <span>Intensive (40h)</span>
                  </div>
                </div>
              </div>

              {/* Areas of Interest */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-wider">
                  <span className="text-[#9B9993]">
                    AREAS OF INTEREST &amp; PASSIONS
                  </span>
                  <span className="text-[#6C6A65]">
                    {interests.length} SELECTED
                  </span>
                </div>

                {interests.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {interests.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[11.5px] font-medium text-[#E05A3A]"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => removeInterest(item)}
                          aria-label={`Remove interest ${item}`}
                          className="text-[#E05A3A]/80 hover:text-[#D64545] transition-colors cursor-pointer"
                        >
                          <CloseIcon className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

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
                    className="flex-1 min-w-0 px-3 py-2 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => addInterest()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1C1F24] hover:bg-[#262930] border border-[#363A44] text-[12.5px] font-medium text-[#F2F0EA] transition-colors cursor-pointer shrink-0"
                  >
                    <Icon.Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6C6A65]">
                  <span>Suggestions:</span>
                  {POPULAR_INTERESTS.filter((i) => !interests.includes(i))
                    .slice(0, 5)
                    .map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => addInterest(s)}
                        className="px-2.5 py-0.5 rounded-sm bg-[#121418] hover:bg-[#1C1F24] border border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
                      >
                        + {s}
                      </button>
                    ))}
                </div>
              </div>

              {/* Current Skills */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 text-[#9B9993]">
                    <Icon.Code className="w-3.5 h-3.5 text-[#10B981]" />
                    CURRENT SKILLS ALREADY LEARNED
                  </span>
                  <span className="text-[#6C6A65]">
                    {skills.length} SKILLS
                  </span>
                </div>

                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 text-[11.5px] font-medium text-[#10B981]"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => removeSkill(item)}
                          aria-label={`Remove skill ${item}`}
                          className="text-[#10B981]/80 hover:text-[#D64545] transition-colors cursor-pointer"
                        >
                          <CloseIcon className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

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
                    className="flex-1 min-w-0 px-3 py-2 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => addSkill()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1C1F24] hover:bg-[#262930] border border-[#363A44] text-[12.5px] font-medium text-[#F2F0EA] transition-colors cursor-pointer shrink-0"
                  >
                    <Icon.Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6C6A65]">
                  <span>Suggestions:</span>
                  {POPULAR_SKILLS.filter((s) => !skills.includes(s))
                    .slice(0, 6)
                    .map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => addSkill(s)}
                        className="px-2.5 py-0.5 rounded-sm bg-[#121418] hover:bg-[#1C1F24] border border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
                      >
                        + {s}
                      </button>
                    ))}
                </div>
              </div>

              {/* Primary Learning Goals */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-goals"
                  className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase tracking-wider"
                >
                  <Icon.Target className="w-3.5 h-3.5 text-[#E05A3A]" />
                  PRIMARY LEARNING GOALS &amp; NOTES
                </label>
                <textarea
                  id="profile-goals"
                  name="learningGoals"
                  rows={3}
                  value={formData.learningGoals}
                  onChange={handleChange}
                  placeholder="e.g. Preparing for an upcoming junior full-stack developer role, or learning how to train local LLMs from scratch."
                  className="w-full p-3 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] resize-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSaving}
              className="min-w-[200px]"
            >
              {isSaving ? (
                <>
                  <Spinner className="w-4 h-4" />
                  Saving Preferences...
                </>
              ) : (
                <>
                  <Icon.CheckCircle className="w-4 h-4" />
                  Save Profile &amp; Preferences
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
