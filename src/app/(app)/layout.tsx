import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/layout/Sidebar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const isDevMode = cookieStore.get("_dev_bypass")?.value === "triskell-dev-2026";

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user && !isDevMode) redirect("/login");

  let displayUser = { name: "Dev Preview", email: "developer@triskell.dev" };

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, avatar_url, email")
      .eq("id", user.id)
      .single();
    displayUser = {
      name: profile?.full_name ?? user.email ?? "Utente",
      email: profile?.email ?? user.email ?? "",
    };
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={displayUser} />
      <div className="flex flex-1 flex-col overflow-hidden">
        {isDevMode && !user && (
          <div className="flex items-center justify-between bg-amber-400 px-4 py-1.5 text-xs font-semibold text-amber-900 shrink-0">
            <span>⚡ DEV MODE — Stai visualizzando l'app senza autenticazione</span>
            <a href="/dev-login?action=exit" className="underline hover:no-underline">
              Esci dal dev mode
            </a>
          </div>
        )}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
