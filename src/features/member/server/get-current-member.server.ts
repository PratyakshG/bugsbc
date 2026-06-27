import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Member } from "@/models/Member";
import { createMember } from "./create-member.server";

export async function getCurrentMember() {
  const session = await getServerSession();

  if (!session?.user) {
    return null;
  }

  await connectDB();

  let member = await Member.findOne({
    userId: session.user.id,
  });

  if (!member) {
    member = await createMember({
      userId: session.user.id,
      displayName: session.user.name,
      avatar: session.user.image,
    });
  }

  return member;
}
