interface SectionLabelProps {
  children: string;
  align?: 'center' | 'left';
  className?: string;
}

export default function SectionLabel({
  children,
  align = 'center',
  className = 'mb-10',
}: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className={`h-px bg-border ${align === 'left' ? 'w-8' : 'flex-1'}`} />
      <span className="font-label text-label-mono uppercase text-accent shrink-0">
        {children}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
