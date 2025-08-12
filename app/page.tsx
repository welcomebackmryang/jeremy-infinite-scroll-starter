"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Mail, Instagram, Music2 } from "lucide-react";

/** 
 * Full‑width feed + text overlay version
 * - No animated waveform in SoundBar (stable layout)
 * - Single-column, edge-to-edge video cards
 * - Bottom overlay (title / client / role) with gradient
 */

const demoVideos = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/beer.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/river.mp4",
];

const baseProjects = [
  { id: "p1", title: "Electric Bloom", client: "Nike / SNKRS", role: "Commercial Composition", media: { type: "video", src: demoVideos[0], poster: "" } },
  { id: "p2", title: "Signal City", client: "Uber", role: "Sound Design", media: { type: "video", src: demoVideos[1], poster: "" } },
  { id: "p3", title: "Metronome Skies", client: "Adidas Originals", role: "Score & Mix", media: { type: "video", src: demoVideos[2], poster: "" } },
  { id: "p4", title: "Chromatic Echoes", client: "Google Arts", role: "Interactive Sound", media: { type: "video", src: demoVideos[0], poster: "" } },
  { id: "p5", title: "Drift", client: "Porsche", role: "Cinematic Score", media: { type: "video", src: demoVideos[1], poster: "" } },
];

const shuffle = (arr: any[]) => arr.map(v => [Math.random(), v] as const).sort((a,b)=>a[0]-b[0]).map(([_,v])=>v);

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white selection:text-black">
      <NoiseBg />
      <TopBar />
      <ScrollProgress />
      <Hero />
      <Statement />
      <InfiniteProjects />
      <Statement compact />
      <Footer />
    </div>
  );
}

/* ------------ Top Bar (no animated bars) ------------ */
function TopBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <div className="px-4 sm:px-6 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <Music2 className="size-5" />
          <span>Jeremy Yang</span>
          <span className="text-zinc-400">/ Composer & Sound Designer</span>
        </div>
        <div className="ml-auto flex items-center gap-5 text-sm">
          <a href="#work" className="hover:text-white text-zinc-300">Work</a>
          <a href="#about" className="hover:text-white text-zinc-300">About</a>
          <a href="#contact" className="hover:text-white text-zinc-300">Contact</a>
        </div>
      </div>
      <SoundBar />
    </div>
  );
}

function SoundBar() {
  // Minimal, no animation to avoid layout shifts
  return (
    <div className="border-t border-white/10">
      <div className="px-4 sm:px-6 py-2 flex items-center gap-4">
        <span className="text-xs text-zinc-400">
          Sound moves people. Design it with intention.
        </span>
        <div className="ml-auto">
          <TransportButton />
        </div>
      </div>
    </div>
  );
}

function TransportButton() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.play().catch(()=>{});
    else audioRef.current.pause();
  }, [playing]);

  return (
    <div className="flex items-center gap-2">
      <audio ref={audioRef} src="/demo/loop.wav" loop muted={muted} preload="none" />
      <button onClick={() => setPlaying(p => !p)} className="px-2 py-1 rounded-lg border border-white/15 hover:border-white/30">
        {playing ? <Pause className="size-4"/> : <Play className="size-4"/>}
      </button>
      <button onClick={() => setMuted(m => !m)} className="px-2 py-1 rounded-lg border border-white/15 hover:border-white/30">
        {muted ? <VolumeX className="size-4"/> : <Volume2 className="size-4"/>}
      </button>
    </div>
  );
}

/* ------------ Scroll progress ------------ */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 h-[2px] origin-left bg-white/70 z-[60]"/>;
}

/* ------------ Hero / Statement ------------ */
function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.4]);

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <motion.div style={{ y, opacity }} className="px-4 sm:px-6 pt-24 pb-28">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold
