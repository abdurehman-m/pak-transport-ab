import { Navbar } from "@/components/navbar/Navbar";

export function TerminalPage() {
  return (
    <>
      <Navbar logoAlt="Pak Transport logo" />
      <main className="mx-auto max-w-7xl px-margin pt-32 pb-xl text-center">
        <div className="rounded-3xl border border-outline-variant/50 bg-surface p-16 shadow-lg shadow-slate-900/5">
          <p className="font-label-bold uppercase tracking-widest text-primary">
            Terminal
          </p>
          <h1 className="mt-8 text-4xl font-display text-secondary sm:text-5xl">
            Terminal page content is under design.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-on-surface-variant">
            This terminal page has been scaffolded and is ready for your new layout and sections.
          </p>
        </div>
      </main>
    </>
  );
}