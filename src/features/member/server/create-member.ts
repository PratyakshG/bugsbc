import { connectDB } from "@/lib/db";
import { Member } from "@/models/Member";

type CreateMemberInput = {
  userId: string;
  displayName: string;
  avatar?: string | null;
};

export async function createMember({
  userId,
  displayName,
  avatar,
}: CreateMemberInput) {
  await connectDB();

  const existing = await Member.findOne({
    userId,
  });

  if (existing) {
    return existing;
  }

  return Member.create({
    userId,
    displayName,
    avatar: avatar ?? "",
  });
}
