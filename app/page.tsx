export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] px-6 py-16 text-[#141414]">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl flex-col justify-between gap-12">
        <header className="flex items-center justify-between gap-6 text-sm">
          <span className="font-semibold">Codex Sites</span>
          <span className="text-[#5c655f]">Live hello-world check</span>
        </header>

        <section className="grid items-center gap-12 md:grid-cols-[1fr_220px]">
          <div className="max-w-3xl">
            <p className="mb-5 text-base font-medium text-[#136f63]">
              Published from this workspace
            </p>
            <h1 className="text-6xl font-semibold sm:text-7xl">
              Hello world.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-[#4a4f4b]">
              A tiny Codex Sites page is up and ready to share.
            </p>
          </div>

          <div className="flex justify-start md:justify-end">
            <img
              src="/globe.svg"
              alt=""
              className="h-40 w-40 rounded-lg border border-[#d7d0c6] bg-white p-8 shadow-sm"
            />
          </div>
        </section>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5c655f]">
          <span>Built with vinext</span>
          <span>Hosted on Codex Sites</span>
        </footer>
      </div>
    </main>
  );
}
