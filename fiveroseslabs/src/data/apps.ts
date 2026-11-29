export type AppStatus = "Planned" | "In development" | "Beta" | "Live";

export interface App {
  /** Display name of the app */
  name: string;
  /** One-line pitch shown under the name */
  tagline: string;
  /** Short paragraph describing what it does */
  description: string;
  status: AppStatus;
  /** Public GitHub repository URL */
  repo: string;
  /** Optional live/demo URL */
  url?: string;
  /** Optional tech tags */
  tags?: string[];
}

/**
 * Add a new app by adding an object to this array.
 * The homepage renders one card per entry, newest first.
 */
export const apps: App[] = [
  {
    name: "IronLabs",
    tagline: "The first experiment out of the lab.",
    description:
      "An offline-first hybrid training lab that unifies serious strength lifting, functional HIIT conditioning, and endurance running in one fast, distraction-free workspace — with measurable KPIs, interactive 3D muscular anatomy, and animated form guidance. Zero ads, zero tracking, no mandatory accounts, fully offline.",
    status: "In development",
    repo: "https://github.com/FiveRosesLabs/IronLabs",
    tags: ["Offline-first", "Strength", "HIIT", "Running"],
  },
  {
    name: "AfterHours",
    tagline: "One phone. Both lives.",
    description:
      "A work-to-personal handoff tool that routes work calls and messages to your personal phone, so you can leave the second device behind. Clear boundaries, nothing missed, peace of mind after hours.",
    status: "Planned",
    repo: "https://github.com/FiveRosesLabs/AfterHours",
    tags: ["Calls", "Messaging", "Handoff"],
  },
];
