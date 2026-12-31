import { cn } from '@/lib/utils'

type BadgeTone = 'neutral' | 'primary' | 'warm' | 'error'

interface StatusBadgeProps {
  label: string
  tone?: BadgeTone
  className?: string
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'border-border bg-background text-text-secondary',
  primary: 'border-secondary bg-secondary text-on-secondary',
  warm: 'border-warm/30 bg-warm-subtle text-warm',
  error: 'border-error/30 bg-error-subtle text-error',
}

export function StatusBadge({ label, tone = 'neutral', className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-medium capitalize',
        toneClasses[tone],
        className
      )}
    >
      {label.replace(/_/g, ' ')}
    </span>
  )
}
