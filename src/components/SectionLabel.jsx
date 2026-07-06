export default function SectionLabel({ index, label }) {
  return (
    <div className="mb-4 flex items-center gap-3 font-mono text-xs text-muted">
      <span className="text-accent2">{index}</span>
      <span className="h-px flex-1 max-w-[40px] bg-border" />
      <span className="uppercase tracking-widest">{label}</span>
    </div>
  );
}
