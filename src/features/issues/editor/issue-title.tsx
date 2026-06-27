interface Props {
  value: string;
}

export function IssueTitle({ value }: Props) {
  return (
    <input
      defaultValue={value}
      placeholder="Start typing a descriptive title..."
      className="w-full border-none bg-transparent text-3xl font-bold outline-none placeholder:text-muted-foreground"
    />
  );
}
