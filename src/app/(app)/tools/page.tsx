import { ArrowUpRight, BookOpen, Clapperboard, FolderOpen, Layers3 } from "lucide-react";

const archiveUrl = "https://triskell-content-archive.triskellecosystem.chatgpt.site";

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">Triskell Ecosystem</p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">Strumenti</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Archivio e metodo operativo per i contenuti creati con Codex.</p>
      </div>

      <section className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-2xl gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white"><FolderOpen className="h-6 w-6" /></div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Archivio caroselli e video</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">Cerca i contenuti, filtra per stato, apri la cartella di lavoro e ritrova la chat Codex collegata. Gli stati distinguono pubblicato, programmato, pronto da verificare e in lavorazione.</p>
              <p className="mt-2 text-xs text-gray-500">Archivio privato: potrebbe essere richiesto l’accesso al tuo account ChatGPT.</p>
            </div>
          </div>
          <a href={archiveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700">
            Apri archivio <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-5">
          <Layers3 className="h-6 w-6 text-violet-600" />
          <h2 className="mt-3 font-semibold text-gray-900">Caroselli</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Formato 4:5, stile Triskell, una sola azione dominante: commentare “GUIDA”. CTA leggibile in ogni slide; cover e chiusura promettono solo la Guida al Vibe Coding.</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5">
          <Clapperboard className="h-6 w-6 text-violet-600" />
          <h2 className="mt-3 font-semibold text-gray-900">Video e avatar</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Per Tommy si parte dallo studio chiaro con pianta e dall’avatar recente. Maschera verificata sul nuovo girato anche in movimento. Nel parlato: “intelligenza artificiale” o il nome dello strumento, con sottotitoli coerenti.</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5">
          <BookOpen className="h-6 w-6 text-violet-600" />
          <h2 className="mt-3 font-semibold text-gray-900">Marchi e fonti</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Quando un prodotto è citato, usa il suo logo ufficiale senza ridisegnarlo. Distingui il marchio del prodotto da quello dell’azienda. Conserva fonti, export e chat insieme al contenuto.</p>
        </article>
      </div>
    </div>
  );
}
