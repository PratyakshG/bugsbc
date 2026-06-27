// issue-workspace.tsx

import { IssueDocument } from "@/models/Issue";
import { WorkspaceHeader } from "./workspace-header";
import { DescriptionEditor, IssueTitle } from "../editor";

interface IssueWorkspaceProps {
  draft: IssueDocument;
}

export function IssueWorkspace({ draft }: IssueWorkspaceProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
      <WorkspaceHeader />

      <IssueTitle value={draft.title} />

      <DescriptionEditor value={draft.description} />
    </div>
  );
}
