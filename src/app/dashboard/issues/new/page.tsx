// This page never renders UI.
// Its entire job is:
// Enter Route -> Create Draft -> Redirect

import { redirect } from "next/navigation";

import { createDraft } from "@/features/issues";

export default async function NewIssuePage() {
  const draft = await createDraft();

  redirect(`/dashboard/issues/drafts/${draft.id}`);
}
