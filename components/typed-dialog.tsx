import { DialogBox } from '@/components/mako'

// The typewriter box grows as it types. A hidden full-text copy in the same grid cell
// holds the final size from the first frame, so nothing below it moves.
export function TypedDialog({ speaker, text }: { speaker: string; text: string }) {
  return (
    <div className="typed-dialog">
      <DialogBox speaker={speaker} text={text} aria-hidden="true" inert className="typed-dialog-sizer" />
      <DialogBox speaker={speaker} text={text} typewriter speedMs={18} />
    </div>
  )
}
