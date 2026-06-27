// interface WorkspaceHeaderProps {}

export function WorkspaceHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background">
      <div className="flex items-center gap-4">
        Back
        <span className="text-muted-foreground">Draft</span>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-sm text-muted-foreground">Saved</span>

        <button>Publish</button>
      </div>
    </header>
  );
}
