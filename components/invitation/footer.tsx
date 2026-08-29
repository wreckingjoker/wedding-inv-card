import { coupleData } from "@/lib/couple-data"

export function InvitationFooter() {
  return (
    <footer className="border-t border-accent/20 px-6 py-10 text-center">
      <p className="font-serif text-2xl italic text-primary">
        {coupleData.monogram}
      </p>
      <p className="mt-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
        With love, {coupleData.weddingDateLabel}
      </p>
    </footer>
  )
}
