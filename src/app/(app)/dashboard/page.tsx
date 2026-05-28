import { Header } from "@/components/layout/Header";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Heart,
  MessageCircle,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Follower totali", value: "47.2K", change: +5.2, icon: Users },
  { label: "Engagement rate", value: "4.8%", change: +0.3, icon: Heart },
  { label: "Commenti", value: "1.204", change: -1.1, icon: MessageCircle },
  { label: "Impression", value: "312K", change: +12.4, icon: Eye },
];

const platforms = [
  { name: "Instagram", followers: "24.1K", growth: "+3.2%", label: "IG", color: "bg-pink-500" },
  { name: "LinkedIn", followers: "8.9K", growth: "+7.1%", label: "LI", color: "bg-blue-600" },
  { name: "TikTok", followers: "11.3K", growth: "+9.4%", label: "TK", color: "bg-gray-900" },
  { name: "YouTube", followers: "2.9K", growth: "+1.8%", label: "YT", color: "bg-red-600" },
];

const recentPosts = [
  { platform: "Instagram", content: "Guida completa al content marketing...", date: "28 mag", likes: 342, comments: 28 },
  { platform: "LinkedIn", content: "3 strategie per crescere su LinkedIn nel 2026", date: "27 mag", likes: 198, comments: 45 },
  { platform: "TikTok", content: "Tutorial: creare caroselli virali", date: "26 mag", likes: 1204, comments: 87 },
];

export default function DashboardPage() {
  return (
    <div>
      <Header title="Dashboard" subtitle="Panoramica dei tuoi canali social" />

      <div className="p-6 space-y-6">
        {/* KPI cards */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map(({ label, value, change, icon: Icon }) => (
            <div key={label} className="rounded-xl bg-white border border-gray-100 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{label}</span>
                <div className="rounded-lg bg-violet-50 p-2">
                  <Icon className="h-4 w-4 text-violet-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <div className={cn("flex items-center gap-1 mt-1 text-sm font-medium", change >= 0 ? "text-emerald-600" : "text-red-500")}>
                {change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {change >= 0 ? "+" : ""}{change}% rispetto alla scorsa settimana
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Platform overview */}
          <div className="col-span-1 rounded-xl bg-white border border-gray-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Piattaforme</h2>
            <div className="space-y-3">
              {platforms.map(({ name, followers, growth, label, color }) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center text-white text-xs font-bold", color)}>
                      {label}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{name}</p>
                      <p className="text-xs text-gray-500">{followers} follower</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-emerald-600">{growth}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent posts */}
          <div className="col-span-2 rounded-xl bg-white border border-gray-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Post recenti</h2>
            <div className="space-y-3">
              {recentPosts.map((post, i) => (
                <div key={i} className="flex items-center gap-4 rounded-lg border border-gray-100 p-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">
                        {post.platform}
                      </span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                    </div>
                    <p className="text-sm text-gray-700 truncate">{post.content}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 shrink-0">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" /> {post.comments}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
