import { Sparkles } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 flex-col justify-between p-12">
        <div className="flex items-center gap-2 text-white">
          <Sparkles className="h-6 w-6 text-violet-400" />
          <span className="text-lg font-bold">Triskell Content Studio</span>
        </div>
        <div>
          <blockquote className="text-2xl font-semibold text-white leading-snug mb-4">
            "Crea contenuti che convertono,<br />monitora ciò che conta,<br />pianifica con intelligenza."
          </blockquote>
          <p className="text-gray-400 text-sm">Piattaforma all-in-one per il social media marketing.</p>
        </div>
        <div className="flex gap-6 text-sm text-gray-500">
          <span>Instagram</span>
          <span>LinkedIn</span>
          <span>TikTok</span>
          <span>YouTube</span>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <Sparkles className="h-5 w-5 text-violet-600" />
            <span className="font-bold text-gray-900">Triskell Content Studio</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
