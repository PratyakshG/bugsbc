import { z } from "zod";

export const onboardingSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must contain at least 3 characters.")
    .max(30)
    .regex(
      /^[a-z0-9._]+$/,
      "Only lowercase letters, numbers, dots and underscores are allowed.",
    ),

  displayName: z.string().trim().min(2).max(50),

  bio: z.string().trim().max(300).optional(),

  primarySkills: z.array(z.string()).max(15),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
