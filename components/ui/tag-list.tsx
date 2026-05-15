type TagListProps = {
  tags: string[];
  ariaLabel?: string;
};

export function TagList({ tags, ariaLabel }: TagListProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          className="rounded-[6px] border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-600"
          key={tag}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
