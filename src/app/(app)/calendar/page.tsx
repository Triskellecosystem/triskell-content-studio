"use client";

import { Header } from "@/components/layout/Header";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const MONTHS = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];

interface Post {
  id: string;
  day: number;
  platform: "instagram" | "linkedin" | "tiktok" | "youtube";
  title: string;
  time: string;
}

const samplePosts: Post[] = [
  { id: "1", day: 2, platform: "instagram", title: "Carosello: 5 tips SEO", time: "09:00" },
  { id: "2", day: 2, platform: "linkedin", title: "Case study: +300% engagement", time: "11:30" },
  { id: "3", day: 5, platform: "tiktok", title: "Tutorial caroselli virali", time: "18:00" },
  { id: "4", day: 9, platform: "instagram", title: "Reel: dietro le quinte", time: "17:00" },
  { id: "5", day: 12, platform: "youtube", title: "Video: Social Media 2026", time: "15:00" },
  { id: "6", day: 15, platform: "linkedin", title: "Thread: AI nel marketing", time: "09:00" },
  { id: "7", day: 19, platform: "instagram", title: "Post: citazione motivazionale", time: "10:00" },
  { id: "8", day: 23, platform: "tiktok", title: "Trend challenge", time: "20:00" },
  { id: "9", day: 28, platform: "youtube", title: "Podcast ep.12", time: "14:00" },
];

const platformMeta = {
  instagram: { label: "IG", color: "bg-pink-500" },
  linkedin: { label: "LI", color: "bg-blue-600" },
  tiktok: { label: "TK", color: "bg-gray-800" },
  youtube: { label: "YT", color: "bg-red-600" },
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  );

  function prev() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function next() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  const postsForDay = (day: number) => samplePosts.filter(p => p.day === day);
  const selectedPosts = selectedDay ? postsForDay(selectedDay) : [];

  return (
    <div>
      <Header title="Calendario Editoriale" subtitle="Pianifica e gestisci i tuoi contenuti" />

      <div className="flex h-[calc(100vh-73px)]">
        <div className="flex-1 p-6">
          <div className="rounded-xl bg-white border border-gray-100 shadow-sm overflow-hidden">
            {/* Calendar header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">
                {MONTHS[month]} {year}
              </h2>
              <div className="flex items-center gap-2">
                <button onClick={prev} className="rounded-lg border border-gray-200 p-1.5 hover:bg-gray-50 transition-colors">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button onClick={next} className="rounded-lg border border-gray-200 p-1.5 hover:bg-gray-50 transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="ml-2 flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white px-3 py-1.5 text-sm font-medium transition-colors">
                  <Plus className="h-4 w-4" /> Nuovo post
                </button>
              </div>
            </div>

            {/* Day names */}
            <div className="grid grid-cols-7 border-b border-gray-100">
              {DAYS.map(d => (
                <div key={d} className="py-2 text-center text-xs font-semibold text-gray-400">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 auto-rows-fr">
              {cells.map((day, i) => {
                const posts = day ? postsForDay(day) : [];
                const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                const isSelected = day === selectedDay;

                return (
                  <div
                    key={i}
                    onClick={() => day && setSelectedDay(day)}
                    className={cn(
                      "min-h-[100px] border-r border-b border-gray-100 p-2 transition-colors",
                      day ? "cursor-pointer hover:bg-gray-50" : "bg-gray-50",
                      isSelected && "bg-violet-50"
                    )}
                  >
                    {day && (
                      <>
                        <span className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-full text-sm mb-1",
                          isToday ? "bg-violet-600 text-white font-bold" : "text-gray-700"
                        )}>
                          {day}
                        </span>
                        <div className="space-y-1">
                          {posts.slice(0, 2).map(post => {
                            const meta = platformMeta[post.platform];
                            return (
                              <div key={post.id} className={cn("flex items-center gap-1 rounded px-1.5 py-0.5 text-white text-[10px] font-medium truncate", meta.color)}>
                                {meta.label} · {post.title}
                              </div>
                            );
                          })}
                          {posts.length > 2 && (
                            <div className="text-[10px] text-gray-400">+{posts.length - 2} altri</div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar: day detail */}
        <div className="w-64 shrink-0 border-l border-gray-200 bg-white p-5">
          {selectedDay ? (
            <>
              <h3 className="font-semibold text-gray-900 mb-4">
                {selectedDay} {MONTHS[month]}
              </h3>
              {selectedPosts.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-400">Nessun post pianificato</p>
                  <button className="mt-3 flex items-center gap-1.5 mx-auto rounded-lg border border-dashed border-violet-300 text-violet-600 px-3 py-2 text-sm hover:bg-violet-50 transition-colors">
                    <Plus className="h-4 w-4" /> Aggiungi
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedPosts.map(post => {
                    const meta = platformMeta[post.platform];
                    return (
                      <div key={post.id} className="rounded-lg border border-gray-100 p-3">
                        <div className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-white text-xs font-medium mb-2", meta.color)}>
                          {meta.label}
                        </div>
                        <p className="text-sm font-medium text-gray-900">{post.title}</p>
                        <p className="text-xs text-gray-400 mt-1">{post.time}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-sm text-gray-400">Seleziona un giorno per vedere i post pianificati</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
