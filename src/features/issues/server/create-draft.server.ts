"use server";

import { connectDB } from "@/lib/db";
import { Issue } from "@/models/Issue";
import { ISSUE_STATUS } from "../constants";
import { getCurrentMember } from "@/features/member";

export async function createDraft() {
  const member = await getCurrentMember();

  if (!member) {
    throw new Error("Unauthorized");
  }

  await connectDB();

  const existingDraft = await Issue.findOne({
    ownerId: member._id,
    status: ISSUE_STATUS.DRAFT,
    deletedAt: null,
  }).sort({
    updatedAt: -1,
  });

  if (existingDraft) {
    return existingDraft;
  }

  return Issue.create({
    ownerId: member._id,
  });
}
