export const ISSUE_STATUS = {
  DRAFT: "DRAFT",
  OPEN: "OPEN",
  RESOLVED: "RESOLVED",
  CLOSED: "CLOSED",
} as const;

export type IssueStatus = (typeof ISSUE_STATUS)[keyof typeof ISSUE_STATUS];

export const ISSUE_DIFFICULTY = {
  BEGINNER: "BEGINNER",
  INTERMEDIATE: "INTERMEDIATE",
  ADVANCED: "ADVANCED",
} as const;

export type IssueDifficulty =
  (typeof ISSUE_DIFFICULTY)[keyof typeof ISSUE_DIFFICULTY];
