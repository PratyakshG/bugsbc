import { Member } from "@/models/Member";

type CreateMemberInput = {
  userId: string;
  displayName?: string | null;
  avatar?: string | null;
};

export async function createMember({
  userId,
  displayName,
  avatar,
}: CreateMemberInput) {
  return Member.create({
    userId,
    displayName: displayName ?? "",
    avatar: avatar ?? "",
  });
}
