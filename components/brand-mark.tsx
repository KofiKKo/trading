import Image from "next/image"
import Link from "next/link"

export function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="CTRDS home">
      <Image
        src="/ctrds-emblem.png"
        alt=""
        width={44}
        height={44}
        className="h-11 w-11"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-black tracking-wider text-foreground">CTRDS</span>
        <span className="mt-1 font-display text-[10px] font-medium tracking-[0.3em] text-accent">
          FOREX SIGNALS
        </span>
      </span>
    </Link>
  )
}
