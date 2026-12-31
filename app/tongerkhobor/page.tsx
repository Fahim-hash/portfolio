"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Download, Images, Layers3, X } from "lucide-react";

type Slide = { filename: string; src: string };
type Project = { title: string; slides: Slide[] };
type Viewer = { title: string; slides: Slide[]; index: number } | null;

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
  { title: "Back To 1971", slides: [1,2,3,4,5,6].map(n => ({ filename: "Artboard " + n + ".png", src: "/tongerkhobor/coursol/Back%20To%201971/Artboard%20" + n + ".png" })) },
  { title: "DU Admission", slides: [1,2,3,4,5,6,7].map(n => ({ filename: "Artboard " + n + ".png", src: "/tongerkhobor/coursol/DU%20Admission/Artboard%20" + n + ".png" })) },
  { title: "Post HSC Idea", slides: [1,2,3,4,5,6].map(n => ({ filename: "Artboard " + n + ".png", src: "/tongerkhobor/coursol/Post%20HSC%20Idea/Artboard%20" + n + ".png" })) },
  { title: "Winter Places", slides: [1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => ({ filename: "Artboard " + n + ".png", src: "/tongerkhobor/coursol/Winter%20Places/Artboard%20" + n + ".png" })) },
];

type Tab = "all" | "carousels" | "assets";

export default function TongErKhoborPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [viewer, setViewer] = useState<Viewer>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const close = useCallback(() => setViewer(null), []);
  const move = useCallback((step: number) => {
    setViewer(current => current ? { ...current, index: (current.index + step + current.slides.length) % current.slides.length } : null);
  }, []);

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
    <main className="min-h-screen bg-[#080808] text-white selection:bg-orange-400/30">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-amber-500/[0.07] blur-[140px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1480px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
        <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to portfolio</a>
        <header className="mb-10 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-orange-300"><span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Selected Client Work</span>
            <h1 className="text-5xl font-black tracking-[-0.06em] sm:text-7xl lg:text-8xl">TongEr<span className="text-orange-400">Khobor</span></h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">A collection of visual stories, campaign creatives and carousel designs created for TongErKhobor.</p>
          </div>
          <div className="flex gap-8">
            <div><div className="text-3xl font-bold">{singles.length + projects.reduce((n, p) => n + p.slides.length, 0)}</div><div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-zinc-500">Design slides</div></div>
            <div><div className="text-3xl font-bold">{projects.length}</div><div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-zinc-500">Carousels</div></div>
          </div>
        </header>

        <nav aria-label="Gallery sections" className="mb-10 flex flex-wrap gap-2">
          {([{ id: "all", label: "All Designs", Icon: Images }, { id: "carousels", label: "Carousels", Icon: Layers3 }, { id: "assets", label: "Assets", Icon: Download }] as const).map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} className={"inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold transition " + (tab === item.id ? "border-orange-400 bg-orange-400 text-black" : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white")}>
              <item.Icon className="h-4 w-4" />{item.label}{item.id === "all" ? <span className="opacity-70">{singles.length + projects.length}</span> : null}
            </button>
          ))}
        </nav>

        {(tab === "all" || tab === "carousels") && <section className="mb-14">
          <div className="mb-6"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-300">01 / Campaign sequences</p><h2 className="text-2xl font-bold sm:text-3xl">Carousel Projects</h2></div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {projects.map(project => <motion.button key={project.title} type="button" onClick={() => open(project.title, project.slides)} whileHover={{ y: -5 }} className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-zinc-900/70 text-left transition hover:border-orange-400/40">
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
                <Image src={project.slides[0].src} alt={project.title + " — Artboard 1"} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] text-white backdrop-blur-md">{project.slides.length} slides</span>
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4"><div><h3 className="font-semibold">{project.title}</h3><p className="mt-1 text-xs text-zinc-500">Artboard 1.png</p></div><span className="text-xs font-medium text-orange-300">View <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></span></div>
            </motion.button>)}
          </div>
        </section>}

        {tab === "all" && <section>
          <div className="mb-6 flex items-end justify-between"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-300">02 / Individual creatives</p><h2 className="text-2xl font-bold sm:text-3xl">Single Designs</h2></div><span className="text-xs text-zinc-500">{singles.length} designs</span></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {singles.map(design => <motion.button key={design.filename} type="button" onClick={() => open(design.filename, [design])} whileHover={{ y: -4 }} className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 text-left transition hover:border-orange-400/40">
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950"><Image src={design.src} alt={design.filename} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" /><span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span></div>
              <div className="p-3 sm:p-4"><p className="truncate text-xs font-semibold text-zinc-200 sm:text-sm">{design.filename}</p></div>
            </motion.button>)}
          </div>
        </section>}

        {tab === "assets" && <section className="mx-auto max-w-3xl">
          <div className="mb-7"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-300">03 / Brand resources</p><h2 className="text-2xl font-bold sm:text-3xl">Downloadable Assets</h2><p className="mt-2 text-sm text-zinc-500">Original brand asset included with the project.</p></div>
          <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-zinc-900/60 p-6 sm:grid-cols-[220px_1fr] sm:items-center sm:p-8">
            <div className="grid aspect-square place-items-center rounded-2xl border border-white/10 bg-white p-8"><Image src="/tongerkhobor/logo.png" alt="TongErKhobor logo" width={420} height={420} className="h-full w-full object-contain" /></div>
            <div><span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-300">PNG / Brand logo</span><h3 className="mt-2 text-2xl font-bold">TongErKhobor Logo</h3><p className="mt-2 text-sm leading-6 text-zinc-400">The original PNG logo from the project assets folder.</p><a href="/tongerkhobor/logo.png" download="logo.png" className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-3 text-xs font-bold text-black transition hover:bg-orange-300"><Download className="h-4 w-4" /> Download logo.png</a><p className="mt-3 font-mono text-[10px] text-zinc-600">public/tongerkhobor/logo.png</p></div>
          </div>
        </section>}

        <footer className="mt-20 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-zinc-600 sm:flex-row"><span>TongErKhobor / Selected Design Archive</span><span>Designed by Fahim Muddasir</span></footer>
      </div>

      <AnimatePresence>
        {viewer && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-xl sm:p-6" role="dialog" aria-modal="true" aria-label={viewer.title + " gallery viewer"}>
          <button type="button" onClick={close} aria-label="Close viewer" className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"><X className="h-5 w-5" /></button>
          <div className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-4" onClick={e => e.stopPropagation()}>
            <div className="flex w-full items-center justify-between gap-4 px-1 pr-14"><div className="min-w-0"><p className="truncate text-sm font-semibold sm:text-base">{viewer.title}</p><p className="mt-1 text-[10px] text-zinc-500">{viewer.slides[viewer.index].filename}</p></div><span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-zinc-300">{viewer.index + 1} / {viewer.slides.length}</span></div>
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center" onTouchStart={e => setTouchX(e.touches[0].clientX)} onTouchEnd={e => { if (touchX === null) return; const delta = e.changedTouches[0].clientX - touchX; if (Math.abs(delta) > 45 && viewer.slides.length > 1) move(delta < 0 ? 1 : -1); setTouchX(null); }}>
              {viewer.slides.length > 1 && <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className="absolute left-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-white sm:left-2 sm:h-12 sm:w-12"><ChevronLeft className="h-6 w-6" /></button>}
              <div className="relative h-full max-h-[calc(100dvh-190px)] w-full"><AnimatePresence mode="wait"><motion.div key={viewer.slides[viewer.index].src} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.18 }} className="absolute inset-0"><Image src={viewer.slides[viewer.index].src} alt={viewer.title + " — " + viewer.slides[viewer.index].filename} fill priority sizes="100vw" className="object-contain" /></motion.div></AnimatePresence></div>
              {viewer.slides.length > 1 && <button type="button" onClick={() => move(1)} aria-label="Next slide" className="absolute right-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-white sm:right-2 sm:h-12 sm:w-12"><ChevronRight className="h-6 w-6" /></button>}
            </div>
            <div className="flex w-full items-center justify-between gap-4 px-1"><p className="text-[10px] text-zinc-500">{viewer.slides.length > 1 ? "Swipe or use keyboard arrow keys" : "Single design preview"}</p><a href={viewer.slides[viewer.index].src} download={viewer.slides[viewer.index].filename} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] font-semibold text-zinc-200 hover:border-orange-400/50 hover:text-orange-300"><Download className="h-3.5 w-3.5" /> Download</a></div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </main>
  );
}
