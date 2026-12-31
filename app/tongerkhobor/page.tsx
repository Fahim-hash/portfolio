"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, X } from "lucide-react";

type Slide = { filename: string; src: string };
type Project = { title: string; slides: Slide[] };
type Viewer = { title: string; slides: Slide[]; index: number } | null;
type Tab = "designs" | "carousels" | "assets";

const singles: Slide[] = [
  { filename: "14.png", src: "/tongerkhobor/14.png" },
  { filename: "26 march.png", src: "/tongerkhobor/26%20march.png" },
  { filename: "Eid Mubarak.png", src: "/tongerkhobor/Eid%20Mubarak.png" },
  { filename: "Election Mubarak.png", src: "/tongerkhobor/Election%20Mubarak.png" },
  { filename: "Hamba Mubarak.png", src: "/tongerkhobor/Hamba%20Mubarak.png" },
  { filename: "LAST PAGE.png", src: "/tongerkhobor/LAST%20PAGE.png" },
  { filename: "SSC Result.png", src: "/tongerkhobor/SSC%20Result.png" },
  { filename: "chithi dibosh.png", src: "/tongerkhobor/chithi%20dibosh.png" },
  { filename: "chrismas.png", src: "/tongerkhobor/chrismas.png" },
  { filename: "hpn27.png", src: "/tongerkhobor/hpn27.png" },
  { filename: "human rights day.png", src: "/tongerkhobor/human%20rights%20day.png" },
  { filename: "rate 26.png", src: "/tongerkhobor/rate%2026.png" },
];

const projects: Project[] = [
  { title: "Back To 1971", slides: [1,2,3,4,5,6].map(n => ({ filename: `Artboard ${n}.png`, src: `/tongerkhobor/coursol/Back%20To%201971/Artboard%20${n}.png` })) },
  { title: "DU Admission", slides: [1,2,3,4,5,6,7].map(n => ({ filename: `Artboard ${n}.png`, src: `/tongerkhobor/coursol/DU%20Admission/Artboard%20${n}.png` })) },
  { title: "Post HSC Idea", slides: [1,2,3,4,5,6].map(n => ({ filename: `Artboard ${n}.png`, src: `/tongerkhobor/coursol/Post%20HSC%20Idea/Artboard%20${n}.png` })) },
  { title: "Winter Places", slides: [1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => ({ filename: `Artboard ${n}.png`, src: `/tongerkhobor/coursol/Winter%20Places/Artboard%20${n}.png` })) },
];

export default function TongErKhoborPage() {
  const [tab, setTab] = useState<Tab>("designs");
  const [viewer, setViewer] = useState<Viewer>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const close = useCallback(() => setViewer(null), []);
  const move = useCallback((step: number) => {
    setViewer(current => current ? { ...current, index: (current.index + step + current.slides.length) % current.slides.length } : null);
  }, []);
  const goTo = (index: number) => setViewer(current => current ? { ...current, index } : null);

  useEffect(() => {
    if (!viewer) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [viewer, close, move]);

  const open = (title: string, slides: Slide[]) => setViewer({ title, slides, index: 0 });

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        <a href="/" className="mb-7 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft className="h-4 w-4" /> Portfolio</a>
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-orange-400">Design portfolio</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">TongErKhobor</h1>
            <p className="mt-3 text-sm text-zinc-400">Campaign designs and carousel stories.</p>
          </div>
          <p className="text-sm text-zinc-500">{singles.length} designs · {projects.length} carousels</p>
        </header>

        <nav className="mb-8 flex gap-2 border-b border-white/10 pb-3" aria-label="Gallery sections">
          {([{ id: "designs", label: "Designs" }, { id: "carousels", label: "Carousels" }, { id: "assets", label: "Assets" }] as const).map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} className={`rounded-full px-4 py-2 text-sm transition ${tab === item.id ? "bg-white text-black" : "text-zinc-400 hover:bg-white/10 hover:text-white"}`}>{item.label}</button>
          ))}
        </nav>

        {(tab === "designs" || tab === "carousels") && (
          <section>
            {tab === "carousels" && <h2 className="mb-5 text-lg font-semibold">Carousel posts</h2>}
            {tab === "designs" && <h2 className="mb-5 text-lg font-semibold">Single designs</h2>}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
              {(tab === "designs" ? singles : projects.map(project => project.slides[0])).map((design, index) => {
                const project = tab === "carousels" ? projects[index] : null;
                return (
                  <motion.button key={project?.title ?? design.filename} type="button" onClick={() => open(project?.title ?? design.filename, project?.slides ?? [design])} whileTap={{ scale: 0.98 }} className="group text-left">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900">
                      <Image src={design.src} alt={project?.title ?? design.filename} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover transition duration-300 group-hover:scale-[1.02]" />
                      {project && <span className="absolute right-2 top-2 rounded-full bg-black/65 px-2.5 py-1 text-[11px] backdrop-blur">{project.slides.length} slides</span>}
                    </div>
                    <p className="mt-2 truncate text-xs text-zinc-300 sm:text-sm">{project?.title ?? design.filename}</p>
                  </motion.button>
                );
              })}
            </div>
          </section>
        )}

        {tab === "assets" && (
          <section className="flex max-w-md items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-white p-3"><Image src="/tongerkhobor/logo.png" alt="TongErKhobor logo" width={180} height={180} className="h-full w-full object-contain" /></div>
            <div><h2 className="font-semibold">TongErKhobor logo</h2><p className="mt-1 text-xs text-zinc-500">PNG · Brand asset</p><a href="/tongerkhobor/logo.png" download="logo.png" className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-black"><Download className="h-3.5 w-3.5" /> Download</a></div>
          </section>
        )}

        <footer className="mt-14 border-t border-white/10 pt-5 text-xs text-zinc-600">TongErKhobor · Designed by Fahim Muddasir</footer>
      </div>

      <AnimatePresence>
        {viewer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={viewer.title}>
            <button onClick={close} aria-label="Close viewer" className="absolute right-4 top-4 z-30 grid h-10 w-10 place-items-center rounded-full bg-white/10"><X className="h-5 w-5" /></button>
            <div className="flex h-full w-full max-w-5xl flex-col items-center justify-center gap-3" onClick={event => event.stopPropagation()}>
              <div className="w-full px-1 pr-14">
                <div className="mb-3 flex gap-1.5" aria-label="Slide progress">
                  {viewer.slides.map((slide, index) => <button key={slide.src} onClick={() => goTo(index)} aria-label={`Go to slide ${index + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"><span className={`block h-full rounded-full transition-colors ${index <= viewer.index ? "bg-white" : "bg-transparent"}`} /></button>)}
                </div>
                <div className="flex items-center justify-between gap-3"><p className="truncate text-sm font-semibold">{viewer.title}</p><span className="shrink-0 text-xs text-zinc-400">{viewer.index + 1}/{viewer.slides.length}</span></div>
              </div>
              <div className="relative flex min-h-0 w-full flex-1 items-center justify-center touch-pan-y" onTouchStart={event => setTouchX(event.touches[0].clientX)} onTouchEnd={event => { if (touchX === null) return; const delta = event.changedTouches[0].clientX - touchX; if (Math.abs(delta) > 40 && viewer.slides.length > 1) move(delta < 0 ? 1 : -1); setTouchX(null); }}>
                <div className="relative h-full max-h-[calc(100dvh-150px)] w-full">
                  <AnimatePresence mode="wait"><motion.div key={viewer.slides[viewer.index].src} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -35 }} transition={{ duration: 0.16 }} className="absolute inset-0"><Image src={viewer.slides[viewer.index].src} alt={`${viewer.title} — ${viewer.slides[viewer.index].filename}`} fill priority sizes="100vw" className="object-contain" /></motion.div></AnimatePresence>
                </div>
                {viewer.slides.length > 1 && <>
                  <button onClick={() => move(-1)} aria-label="Previous slide" className="absolute left-1 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white sm:left-3 sm:h-11 sm:w-11"><ChevronLeft className="h-5 w-5" /></button>
                  <button onClick={() => move(1)} aria-label="Next slide" className="absolute right-1 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white sm:right-3 sm:h-11 sm:w-11"><ChevronRight className="h-5 w-5" /></button>
                </>}
              </div>
              <div className="flex w-full items-center justify-between px-1"><p className="truncate text-xs text-zinc-500">{viewer.slides[viewer.index].filename}</p><a href={viewer.slides[viewer.index].src} download={viewer.slides[viewer.index].filename} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-zinc-200"><Download className="h-3.5 w-3.5" /> Save</a></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
