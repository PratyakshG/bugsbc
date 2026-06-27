"use server";

import { connectDB } from "@/lib/db";
import { getCurrentMember } from "@/features/member";
import { Issue } from "@/models/Issue";

export async function getDraft(issueId: string) {
  const member = await getCurrentMember();

  if (!member) {
    return null;
  }

  await connectDB();

  return Issue.findOne({
    _id: issueId,
    ownerId: member._id,
    deletedAt: null,
  });
}
