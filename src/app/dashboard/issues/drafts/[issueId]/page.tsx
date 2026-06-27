import { notFound } from "next/navigation";

import { getDraft } from "@/features/issues";
import { IssueWorkspace } from "@/features/issues/workspace";

interface Props {
  params: Promise<{
    issueId: string;
  }>;
}

export default async function DraftPage({ params }: Props) {
  const { issueId } = await params;

  const draft = await getDraft(issueId);

  if (!draft) {
    notFound();
  }

  return <IssueWorkspace draft={draft} />;
}
