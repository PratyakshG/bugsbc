import { notFound } from "next/navigation";

import { getDraft } from "@/features/issues";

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

  return <pre className="text-sm">{JSON.stringify(draft, null, 2)}</pre>;
}
