import { Header } from "@/components/layout/Header";
import { TrendingUp, MessageCircle, AtSign, Hash, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const mentions = [
  { platform: "Instagram", user: "@mariorossi", text: "Ottimo contenuto da @triskellecosystem! Sempre top 🔥", sentiment: "positive", time: "2h fa", avatar: "MR" },
  { platform: "LinkedIn", user: "Giulia Bianchi", text: "Ho seguito il vostro webinar, davvero utile per il mio team.", sentiment: "positive", time: "4h fa", avatar: "GB" },
  { platform: "TikTok", user: "@contentcreator_it", text: "Non sono d'accordo con questo approccio al SEO...", sentiment: "negative", time: "5h fa", avatar: "CC" },
  { platform: "Instagram", user: "@startup_milano", text: "Qualcuno ha provato i loro strumenti?", sentiment: "neutral", time: "8h fa", avatar: "SM" },
  { platform: "YouTube", user: "Luca Ferri", text: "Video super chiaro, finalmente qualcuno che spiega bene.", sentiment: "positive", time: "1g fa", avatar: "LF" },
];

const trends = [
  { tag: "#contentmarketing", volume: "42.1K", change: "+18%", hot: true },
  { tag: "#socialmedia2026", volume: "28.4K", change: "+35%", hot: true },
  { tag: "#caroselli", volume: "15.2K", change: "+7%", hot: false },
  { tag: "#linkedintips", volume: "33.7K", change: "+12%", hot: false },
  { tag: "#reelsidee", volume: "19.9K", change: "+22%", hot: true },
];

const sentimentBadge = {
  positive: { label: "Positivo", color: "bg-emerald-100 text-emerald-700" },
  negative: { label: "Negativo", color: "bg-red-100 text-red-700" },
  neutral: { label: "Neutro", color: "bg-gray-100 text-gray-600" },
};

const platformColor: Record<string, string> = {
  Instagram: "bg-pink-500",
  LinkedIn: "bg-blue-600",
  TikTok: "bg-gray-900",
  YouTube: "bg-red-600",
};

export default function MonitoringPage() {
  return (
    <div>
      <Header title="Social Monitoring" subtitle="Monitora menzioni, sentiment e trend in tempo reale" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Menzioni oggi", value: "47", icon: AtSign, color: "text-violet-600 bg-violet-50" },
            { label: "Sentiment positivo", value: "78%", icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
            { label: "In attesa risposta", value: "12", icon: Clock, color: "text-amber-600 bg-amber-50" },
            { label: "Alert attivi", value: "3", icon: AlertCircle, color: "text-red-600 bg-red-50" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl bg-white border border-gray-100 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{label}</span>
                <div className={cn("rounded-lg p-2", color.split(" ")[1])}>
                  <Icon className={cn("h-4 w-4", color.split(" ")[0])} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Mentions feed */}
          <div className="col-span-2 rounded-xl bg-white border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-violet-500" /> Menzioni recenti
              </h2>
              <button className="text-xs text-violet-600 hover:underline">Vedi tutte</button>
            </div>
            <div className="divide-y divide-gray-100">
              {mentions.map((m, i) => (
                <div key={i} className="flex items-start gap-3 px-5 py-4">
                  <div className={cn("h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0", platformColor[m.platform] ?? "bg-gray-400")}>
                    {m.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{m.user}</span>
                      <span className="text-xs text-gray-400">{m.platform}</span>
                      <span className={cn("ml-auto text-xs font-medium px-2 py-0.5 rounded-full", sentimentBadge[m.sentiment as keyof typeof sentimentBadge].color)}>
                        {sentimentBadge[m.sentiment as keyof typeof sentimentBadge].label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{m.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending hashtags */}
          <div className="rounded-xl bg-white border border-gray-100 shadow-sm">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Hash className="h-4 w-4 text-violet-500" /> Trend del momento
              </h2>
            </div>
            <div className="p-5 space-y-3">
              {trends.map((t) => (
                <div key={t.tag} className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-gray-900">{t.tag}</span>
                      {t.hot && (
                        <TrendingUp className="h-3.5 w-3.5 text-orange-500" />
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{t.volume} post</span>
                  </div>
                  <span className="text-sm font-medium text-emerald-600">{t.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
