import type { ServiceId } from "@/lib/site";

const common = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ServiceIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case "wiring":
      // Wall plug / outlet
      return (
        <svg {...common} aria-hidden>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <circle cx="12" cy="12" r="5.5" />
          <path d="M10 10.5v2M14 10.5v2" />
        </svg>
      );
    case "lighting":
      // Lightbulb
      return (
        <svg {...common} aria-hidden>
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1.3 1.6 1.5 2.5h5c.2-.9.7-1.7 1.5-2.5A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "panels":
      // Gear / control panel
      return (
        <svg {...common} aria-hidden>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </svg>
      );
    case "ev":
      // Charging station with bolt
      return (
        <svg {...common} aria-hidden>
          <path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
          <path d="M3.5 21h11" />
          <path d="M15 9h2.5a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9.5L20 7" />
          <path d="M10.8 6.5 8 11h2.5L9 15.5l3.5-5H10l.8-3.5Z" />
        </svg>
      );
    case "solar":
      // Sun over a solar panel
      return (
        <svg {...common} aria-hidden>
          <circle cx="12" cy="8" r="3" />
          <path d="M12 2v1M12 13v1M6 8H5M19 8h-1M7.5 3.5l.7.7M16.5 3.5l-.7.7" />
          <path d="M5 21h14l-1.5-5H6.5L5 21Z" />
          <path d="M9.5 16 9 21M14.5 16l.5 5" />
        </svg>
      );
    case "security":
      // Shield with check
      return (
        <svg {...common} aria-hidden>
          <path d="M12 3 5 6v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10V6l-7-3Z" />
          <path d="m9 11.5 2.2 2.2L15.5 9" />
        </svg>
      );
    case "fencing":
      // Fence posts
      return (
        <svg {...common} aria-hidden>
          <path d="M5 21V7l2-2 2 2v14M15 21V7l2-2 2 2v14" />
          <path d="M5 11h14M5 15h14" />
        </svg>
      );
    case "general":
      // Wrench
      return (
        <svg {...common} aria-hidden>
          <path d="M14.5 6.5a4 4 0 0 0-5.6 4.9L4 16.3a2 2 0 0 0 0 2.8l.9.9a2 2 0 0 0 2.8 0l4.9-4.9a4 4 0 0 0 4.9-5.6l-2.8 2.8-2.5-.7-.7-2.5 2.8-2.8Z" />
        </svg>
      );
  }
}
