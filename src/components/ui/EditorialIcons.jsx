export const BrandLogoSVG = ({ size = 28, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="29"
      height="29"
      rx="6"
      fill="#15171A"
      stroke="#262930"
      strokeWidth="1.5"
    />
    <path
      d="M8.5 22.5L14.5 16.5L18.5 19.5L23.5 10.5"
      stroke="#E05A3A"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <circle
      cx="8.5"
      cy="22.5"
      r="2.25"
      fill="#0E0F11"
      stroke="#F2F0EA"
      strokeWidth="1.5"
    />
    <circle
      cx="14.5"
      cy="16.5"
      r="2"
      fill="#0E0F11"
      stroke="#9B9993"
      strokeWidth="1.5"
    />
    <circle
      cx="23.5"
      cy="10.5"
      r="2.5"
      fill="#E05A3A"
      stroke="#E05A3A"
      strokeWidth="1"
    />
  </svg>
);

export const Icon = {
  Dashboard: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="2.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="11.5" width="6" height="6" rx="1" />
    </svg>
  ),
  Roadmaps: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M2.5 4.5L7.5 2.5L12.5 4.5L17.5 2.5V15.5L12.5 17.5L7.5 15.5L2.5 17.5V4.5Z"
        strokeLinejoin="round"
      />
      <path d="M7.5 2.5V15.5M12.5 4.5V17.5" />
    </svg>
  ),
  Explore: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.5" />
      <polygon
        points="13.2,6.8 11.4,11.4 6.8,13.2 8.6,8.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Mentor: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M3 4.5C3 3.67 3.67 3 4.5 3H15.5C16.33 3 17 3.67 17 4.5V12.5C17 13.33 16.33 14 15.5 14H7.5L3 17.5V4.5Z"
        strokeLinejoin="round"
      />
      <path d="M6.5 7.5H13.5M6.5 10.5H10.5" strokeLinecap="round" />
    </svg>
  ),
  Settings: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="2.75" />
      <path
        d="M10 2.5V4.5M10 15.5V17.5M17.5 10H15.5M4.5 10H2.5M15.3 4.7L13.9 6.1M6.1 13.9L4.7 15.3M15.3 15.3L13.9 13.9M6.1 6.1L4.7 4.7"
        strokeLinecap="round"
      />
    </svg>
  ),
  Profile: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="6.5" r="3.25" />
      <path
        d="M3.5 17C3.5 13.8 6.4 11.75 10 11.75C13.6 11.75 16.5 13.8 16.5 17"
        strokeLinecap="round"
      />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="9" cy="9" r="5.75" />
      <path d="M13.5 13.5L17 17" strokeLinecap="round" />
    </svg>
  ),
  Globe: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.5" />
      <ellipse cx="10" cy="10" rx="3.5" ry="7.5" />
      <path d="M2.75 10H17.25" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M10 4V16M4 10H16" strokeLinecap="round" />
    </svg>
  ),
  Trash: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M3.5 5.5H16.5M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.25 16.5H13.75L14.5 5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.5 8.5V13.5M11.5 8.5V13.5" strokeLinecap="round" />
    </svg>
  ),
  Clock: ({ className = "w-3.5 h-3.5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6V10L12.75 11.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Book: ({ className = "w-3.5 h-3.5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M3 4.5C3 3.7 3.7 3 4.5 3H9.5C10 3 10 3.5 10 4V16.5C10 15.8 9.2 15.25 8.25 15.25H3V4.5Z"
        strokeLinejoin="round"
      />
      <path
        d="M17 4.5C17 3.7 16.3 3 15.5 3H10.5C10 3 10 3.5 10 4V16.5C10 15.8 10.8 15.25 11.75 15.25H17V4.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Star: ({ className = "w-3.5 h-3.5", filled = true }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M10 2.5L12.3 7.2L17.5 7.95L13.75 11.6L14.65 16.8L10 14.35L5.35 16.8L6.25 11.6L2.5 7.95L7.7 7.2L10 2.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Trend: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M2.5 14L7.5 9L11 12.5L17.5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 6H17.5V10.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Check: ({ className = "w-3.5 h-3.5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M4.5 10.5L8.25 14.25L15.75 6.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M4 10H16M11.5 5.5L16 10L11.5 14.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  ArrowLeft: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M16 10H4M8.5 5.5L4 10L8.5 14.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Send: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M17.5 2.5L9 11M17.5 2.5L12 17.5L9 11L2.5 8L17.5 2.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  LogOut: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M7.5 17H4.5C3.67 17 3 16.33 3 15.5V4.5C3 3.67 3.67 3 4.5 3H7.5"
        strokeLinecap="round"
      />
      <path
        d="M13 13.5L16.5 10L13 6.5M16.5 10H7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Flame: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M10.5 2.5C10.5 2.5 15 6 15 11C15 14.04 12.76 16.5 10 16.5C7.24 16.5 5 14.04 5 11C5 8.5 6.8 6.5 7.5 5.5C7.5 7.5 9 8.25 9 8.25C9 6 10.5 2.5 10.5 2.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Mail: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" />
      <path d="M3 5.5L10 10.75L17 5.5" strokeLinejoin="round" />
    </svg>
  ),
  Layers: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M10 2.5L2.5 6.5L10 10.5L17.5 6.5L10 2.5Z"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 10L10 14L17.5 10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 13.5L10 17.5L17.5 13.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Question: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path
        d="M7.75 7.75C7.75 6.5 8.75 5.75 10 5.75C11.25 5.75 12.25 6.5 12.25 7.75C12.25 9.25 10 9.5 10 11.25"
        strokeLinecap="round"
      />
      <circle cx="10" cy="14" r="0.75" fill="currentColor" />
    </svg>
  ),
  Target: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.25" />
      <circle cx="10" cy="10" r="4" />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  CheckCircle: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path
        d="M6.75 10.25L9 12.5L13.5 7.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Bookmark: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M5 3.5C5 2.95 5.45 2.5 6 2.5H14C14.55 2.5 15 2.95 15 3.5V17.5L10 14L5 17.5V3.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Seed: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M12 19C15.5 19 17.5 16 17.5 12.5C17.5 8 12 4.5 12 4.5C12 4.5 6.5 8 6.5 12.5C6.5 16 8.5 19 12 19Z"
        strokeLinejoin="round"
      />
      <path d="M12 19V10.5" strokeLinecap="round" />
    </svg>
  ),
  Plant: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 20V10" strokeLinecap="round" />
      <path
        d="M12 13C12 9.5 14.5 7 18.5 7C18.5 10.5 16 13 12 13Z"
        strokeLinejoin="round"
      />
      <path
        d="M12 15C12 11.5 9.5 9 5.5 9C5.5 12.5 8 15 12 15Z"
        strokeLinejoin="round"
      />
      <path d="M8 20H16" strokeLinecap="round" />
    </svg>
  ),
  Tree: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 20V12" strokeLinecap="round" />
      <path d="M12 4L6 12H18L12 4Z" strokeLinejoin="round" />
      <path d="M8 15.5H16" strokeLinecap="round" />
      <path d="M9 20H15" strokeLinecap="round" />
    </svg>
  ),
  Video: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="6" width="13" height="12" rx="1.5" />
      <path d="M16 10L21 7V17L16 14V10Z" strokeLinejoin="round" />
    </svg>
  ),
  Code: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M8 8L3.5 12L8 16M16 8L20.5 12L16 16M13.5 6L10.5 18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Folder: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M3 6.5C3 5.67 3.67 5 4.5 5H9.5L11.5 7.5H19.5C20.33 7.5 21 8.17 21 9V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5Z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Shuffle: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M16 4H20V8M4 18L20 4M16 20H20V16M14 14L20 20M4 6L9.5 11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Briefcase: ({ className = "w-3.5 h-3.5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="2.5" y="6" width="15" height="10.5" rx="1.5" />
      <path d="M7 6V4.25C7 3.56 7.56 3 8.25 3H11.75C12.44 3 13 3.56 13 4.25V6" />
    </svg>
  ),
  Cap: ({ className = "w-3.5 h-3.5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M10 3.5L2 7.5L10 11.5L18 7.5L10 3.5Z" strokeLinejoin="round" />
      <path d="M5 9.25V14C5 15.25 7.25 16.5 10 16.5C12.75 16.5 15 15.25 15 14V9.25" />
    </svg>
  ),
  Cpu: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="5" y="5" width="10" height="10" rx="1" />
      <rect x="8" y="8" width="4" height="4" />
      <path
        d="M7.5 2.5V5M12.5 2.5V5M7.5 15V17.5M12.5 15V17.5M2.5 7.5H5M2.5 12.5H5M15 7.5H17.5M15 12.5H17.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  Menu: ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 5.5H17M3 10H17M3 14.5H17" strokeLinecap="round" />
    </svg>
  ),
  Google: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M16.5 10.2C16.5 14.2 13.7 17 10 17C6.13 17 3 13.87 3 10C3 6.13 6.13 3 10 3C11.9 3 13.5 3.7 14.7 4.85"
        strokeLinecap="round"
      />
      <path d="M10 10H16.5" strokeLinecap="round" />
    </svg>
  ),
  GitHub: ({ className = "w-4 h-4" }) => (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M7.5 16.5C4.5 17.5 4.5 14.75 3 14.25M12.5 17.5V14.75C12.5 13.8 12.6 13.3 12 12.75C14.6 12.45 17 11.45 17 7.5C17 6.3 16.55 5.3 15.8 4.5C16 4 16.1 3 15.6 2C15.6 2 14.6 1.7 12.5 3.1C11.6 2.85 10.6 2.75 9.6 2.75C8.6 2.75 7.6 2.85 6.7 3.1C4.6 1.7 3.6 2 3.6 2C3.1 3 3.2 4 3.4 4.5C2.65 5.3 2.2 6.3 2.2 7.5C2.2 11.45 4.6 12.45 7.2 12.75C6.65 13.25 6.6 13.75 6.6 14.75V17.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};
