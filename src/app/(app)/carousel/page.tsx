"use client";

import { Header } from "@/components/layout/Header";
import { useState } from "react";
import { Plus, Trash2, ChevronLeft, ChevronRight, Download, Type, Image as ImageIcon, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

interface Slide {
  id: string;
  title: string;
  body: string;
  bgColor: string;
  textColor: string;
}

const COLOR_PRESETS = [
  { bg: "#7C3AED", text: "#FFFFFF" },
  { bg: "#0F172A", text: "#FFFFFF" },
  { bg: "#F0FDF4", text: "#166534" },
  { bg: "#FFF7ED", text: "#9A3412" },
  { bg: "#EFF6FF", text: "#1D4ED8" },
  { bg: "#FFFFFF", text: "#111827" },
];

function createSlide(): Slide {
  return {
    id: Math.random().toString(36).slice(2),
    title: "Titolo slide",
    body: "Descrizione del contenuto qui. Aggiungi il tuo testo...",
    bgColor: "#7C3AED",
    textColor: "#FFFFFF",
  };
}

export default function CarouselPage() {
  const [slides, setSlides] = useState<Slide[]>([createSlide(), createSlide()]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [platform, setPlatform] = useState<"instagram" | "linkedin">("instagram");

  const active = slides[activeIdx];

  function updateSlide(field: keyof Slide, value: string) {
    setSlides((prev) =>
      prev.map((s, i) => (i === activeIdx ? { ...s, [field]: value } : s))
    );
  }

  function addSlide() {
    const newSlide = createSlide();
    setSlides((prev) => [...prev, newSlide]);
    setActiveIdx(slides.length);
  }

  function removeSlide(idx: number) {
    if (slides.length === 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== idx));
    setActiveIdx((prev) => Math.min(prev, slides.length - 2));
  }

  const aspectRatio = platform === "instagram" ? "aspect-square" : "aspect-[4/5]";

  return (
    <div>
      <Header title="Creatore Caroselli" subtitle="Crea e personalizza caroselli per Instagram e LinkedIn" />

      <div className="flex h-[calc(100vh-73px)]">
        {/* Slide list */}
        <div className="w-48 shrink-0 border-r border-gray-200 bg-white overflow-y-auto p-3 space-y-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "group relative w-full rounded-lg overflow-hidden border-2 transition-all",
                activeIdx === idx ? "border-violet-500" : "border-gray-200 hover:border-gray-300"
              )}
            >
              <div
                className="aspect-square flex flex-col items-center justify-center p-2 text-center"
                style={{ backgroundColor: slide.bgColor, color: slide.textColor }}
              >
                <p className="text-[8px] font-bold leading-tight line-clamp-2">{slide.title}</p>
              </div>
              <span className="absolute top-1 left-1 text-[9px] bg-black/40 text-white rounded px-1">{idx + 1}</span>
              {slides.length > 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); removeSlide(idx); }}
                  className="absolute top-1 right-1 hidden group-hover:flex h-4 w-4 items-center justify-center rounded bg-red-500 text-white"
                >
                  <Trash2 className="h-2.5 w-2.5" />
                </button>
              )}
            </button>
          ))}
          <button
            onClick={addSlide}
            className="w-full rounded-lg border-2 border-dashed border-gray-300 hover:border-violet-400 p-3 flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-violet-500 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" /> Aggiungi
          </button>
        </div>

        {/* Preview */}
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-100 p-8 gap-4">
          <div className="flex gap-2 mb-2">
            {(["instagram", "linkedin"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  platform === p ? "bg-violet-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                )}
              >
                {p === "instagram" ? "Instagram" : "LinkedIn"}
              </button>
            ))}
          </div>

          <div
            className={cn("w-72 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 text-center", aspectRatio)}
            style={{ backgroundColor: active?.bgColor, color: active?.textColor }}
          >
            <h2 className="text-xl font-bold mb-3 leading-tight">{active?.title}</h2>
            <p className="text-sm leading-relaxed opacity-90">{active?.body}</p>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <button onClick={() => setActiveIdx(Math.max(0, activeIdx - 1))} disabled={activeIdx === 0}>
              <ChevronLeft className={cn("h-5 w-5", activeIdx === 0 ? "text-gray-300" : "text-gray-600")} />
            </button>
            <span>{activeIdx + 1} / {slides.length}</span>
            <button onClick={() => setActiveIdx(Math.min(slides.length - 1, activeIdx + 1))} disabled={activeIdx === slides.length - 1}>
              <ChevronRight className={cn("h-5 w-5", activeIdx === slides.length - 1 ? "text-gray-300" : "text-gray-600")} />
            </button>
          </div>
        </div>

        {/* Editor panel */}
        <div className="w-72 shrink-0 border-l border-gray-200 bg-white overflow-y-auto p-5 space-y-5">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              <Type className="h-3.5 w-3.5" /> Titolo
            </label>
            <input
              type="text"
              value={active?.title ?? ""}
              onChange={(e) => updateSlide("title", e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              <ImageIcon className="h-3.5 w-3.5" /> Testo
            </label>
            <textarea
              rows={4}
              value={active?.body ?? ""}
              onChange={(e) => updateSlide("body", e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              <Palette className="h-3.5 w-3.5" /> Colori
            </label>
            <div className="grid grid-cols-3 gap-2">
              {COLOR_PRESETS.map(({ bg, text }) => (
                <button
                  key={bg}
                  onClick={() => { updateSlide("bgColor", bg); updateSlide("textColor", text); }}
                  className={cn(
                    "h-10 rounded-lg border-2 transition-all",
                    active?.bgColor === bg ? "border-violet-500 scale-95" : "border-gray-200"
                  )}
                  style={{ backgroundColor: bg }}
                />
              ))}
            </div>
            <div className="mt-3 space-y-2">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Sfondo personalizzato</label>
                <input type="color" value={active?.bgColor} onChange={(e) => updateSlide("bgColor", e.target.value)}
                  className="h-8 w-full rounded cursor-pointer border border-gray-200" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Testo personalizzato</label>
                <input type="color" value={active?.textColor} onChange={(e) => updateSlide("textColor", e.target.value)}
                  className="h-8 w-full rounded cursor-pointer border border-gray-200" />
              </div>
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 text-sm font-medium transition-colors">
            <Download className="h-4 w-4" /> Esporta carosello
          </button>
        </div>
      </div>
    </div>
  );
}
