interface Props {
  value: string;
}

export function DescriptionEditor({ value }: Props) {
  return (
    <textarea
      defaultValue={value}
      placeholder="Describe your problem..."
      className="min-h-125 w-full resize-none rounded-xl border p-6"
    />
  );
}
