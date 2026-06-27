import { InferSchemaType, model, models, Schema, type Model } from "mongoose";
import { ISSUE_DIFFICULTY, ISSUE_STATUS } from "@/features/issues/constants";

// Budget Schema
const budgetSchema = new Schema(
  {
    minimum: {
      type: Number,
      default: 0,
      min: 0,
    },

    maximum: {
      type: Number,
      default: 0,
      min: 0,
    },

    negotiable: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: false,
  },
);

// Attachments Schema
const attachmentSchema = new Schema(
  {
    name: String,

    url: String,

    mimeType: String,

    size: Number,
  },
  {
    _id: false,
  },
);

// Code Snippets Schema
const codeSnippetSchema = new Schema({
  filename: {
    type: String,
    default: "",
  },

  language: {
    type: String,
    default: "typescript",
  },

  code: {
    type: String,
    default: "",
  },
});

// Stats Schema
const statsSchema = new Schema(
  {
    difficulty: {
      type: String,
      enum: Object.values(ISSUE_DIFFICULTY),
      default: ISSUE_DIFFICULTY.BEGINNER,
    },

    views: {
      type: Number,
      default: 0,
    },

    solutionCount: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  },
);

// Main Issue Schema
const issueSchema = new Schema(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: true,
      index: true,
    },

    slug: {
      type: String,
      unique: true,
      sparse: true,
      default: null,
    },

    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: Object.values(ISSUE_STATUS),
      default: ISSUE_STATUS.DRAFT,
      index: true,
    },

    visibility: {
      type: String,
      enum: ["PRIVATE", "PUBLIC"],
      default: "PRIVATE",
    },

    budget: {
      type: budgetSchema,
      default: () => ({}),
    },

    technologies: {
      type: [String],
      default: [],
    },

    attachments: {
      type: [attachmentSchema],
      default: [],
    },

    codeSnippets: {
      type: [codeSnippetSchema],
      default: [],
    },

    acceptedSolutionId: {
      type: Schema.Types.ObjectId,
      ref: "Solution",
      default: null,
    },

    stats: {
      type: statsSchema,
      default: () => ({}),
    },

    publishedAt: Date,

    resolvedAt: Date,

    closedAt: Date,

    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

issueSchema.index({
  ownerId: 1,
  status: 1,
});

issueSchema.index({
  status: 1,
  createdAt: -1,
});

issueSchema.index({
  technologies: 1,
});

issueSchema.index({
  slug: 1,
});

export type IssueDocument = InferSchemaType<typeof issueSchema>;

export const Issue: Model<IssueDocument> =
  models.Issue || model<IssueDocument>("Issue", issueSchema);
