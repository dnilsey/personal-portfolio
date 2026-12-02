export const CONTACT = {
  timeZone: "Asia/Manila",
  timeZoneLabel: "UTC+8",
};

export const REASONS = [
  "Job opportunity",
  "Freelance project",
  "Just saying hi",
] as const;

export type Reason = (typeof REASONS)[number];
export const MESSAGE_MAX = 2000;
export const MESSAGE_MIN = 10;
