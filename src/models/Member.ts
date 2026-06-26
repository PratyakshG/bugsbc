import { InferSchemaType, model, models, Schema } from "mongoose";

const memberSchema = new Schema(
  {
    // Better Auth User ID
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      immutable: true,
    },

    // Public username
    username: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
      minlength: 3,
      maxlength: 30,
      match: /^[a-z0-9._]+$/,
      default: null,
    },

    // Display name shown on the platform
    displayName: {
      type: String,
      trim: true,
      maxlength: 50,
      default: "",
    },

    // Public biography
    bio: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },

    // Profile image
    avatar: {
      type: String,
      default: "",
    },

    // Primary technologies
    primarySkills: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Member = models.Member || model("Member", memberSchema);
export type IMember = InferSchemaType<typeof memberSchema>;
