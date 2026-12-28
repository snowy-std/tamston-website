"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, X } from "lucide-react";
import { pill } from "@/components/shared/Button";
import type { Story } from "@/content/stories";
import { cn } from "@/lib/utils";

function Tile({ story: s, wide, onOpen }: { story: Story; wide: boolean; onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = film.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, []);
  return (
    <article className={cn("flex flex-col", wide && "lg:col-span-2")}>
      <button type="button" onClick={onOpen} aria-label={`Play ${s.name}’s story, with sound`} className="group relative aspect-video w-full cursor-pointer overflow-clip rounded-lg bg-raised focus-visible:-outline-offset-4">
        <video ref={film} src={s.video} muted loop playsInline preload="metadata" tabIndex={-1} aria-hidden="true" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className={cn(pill, "absolute bottom-4 left-4 bg-white text-ink sm:bottom-6 sm:left-6")}><Play className="size-4 fill-current" /> Play</span>
      </button>
      <div className="flex flex-col justify-between gap-6 pt-5 sm:pt-7">
        <blockquote className="max-w-[26ch] text-[clamp(1.7rem,2.6vw,3rem)] leading-[1.05] font-bold tracking-[-0.045em] text-balance">“{s.quote}”</blockquote>
        <div className="flex flex-wrap items-end justify-between gap-4 text-lg leading-snug font-semibold tracking-[-0.02em]">
          <p>{s.name}<br /><span className="text-dim">{s.role}, {s.company}</span></p>
          {s.project && <Link href={`/work/${s.project}`} className={cn(pill, "ring-1 ring-current/40 hover:bg-current/10")}>See the project</Link>}
        </div>
      </div>
    </article>
  );
}

/** The films: each tile plays silently in place, and opens with sound and subtitles. */
export function StoryWall({ stories }: { stories: Story[] }) {
  const [open, setOpen] = useState<Story | null>(null), box = useRef<HTMLDialogElement>(null), opener = useRef<HTMLElement | null>(null);
  useEffect(() => { if (open) box.current!.showModal(); }, [open]);
  // Next keeps a left page alive in the background, so an open film has to be closed on the way out.
  useLayoutEffect(() => { const d = box.current; return () => d?.close(); }, []);
  return (
    <>
      <div className="grid gap-x-3 gap-y-16 lg:grid-cols-2">
        {stories.map((s, i) => <Tile key={s.video} story={s} wide={i % 3 === 0} onOpen={(e) => { opener.current = e.currentTarget; setOpen(s); }} />)}
      </div>
      <dialog ref={box} onClose={() => { setOpen(null); opener.current?.focus({ preventScroll: true }); }} onClick={(e) => { if (e.target === box.current) box.current.close(); }} aria-label={open ? `${open.name}, ${open.company}` : "Story"} className="m-auto w-[min(1280px,94vw)] overflow-visible bg-transparent backdrop:bg-black/85">
        {open && (
          <>
            <button type="button" onClick={() => box.current!.close()} className={cn(pill, "mb-3 ml-auto flex bg-white text-ink")}><X className="size-4" /> Close</button>
            <video src={open.video} controls autoPlay playsInline className="max-h-[80svh] w-full rounded-lg bg-black"><track kind="captions" src={open.captions} srcLang="en" label="English" default /></video>
          </>
        )}
      </dialog>
    </>
  );
}
