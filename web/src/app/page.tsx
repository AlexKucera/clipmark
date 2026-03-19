import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto w-full">
        <span className="text-xl font-bold tracking-tight">Clipmark</span>
        <div className="flex items-center gap-4">
          <Link
            href="/sign-in"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="text-sm font-medium bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold tracking-tight leading-tight mb-6">
            Save anything. <span className="text-brand-600">Understand</span> everything. Find it
            instantly.
          </h1>
          <p className="text-lg text-zinc-600 mb-8 max-w-lg mx-auto leading-relaxed">
            AI-powered bookmarks that extract key insights, auto-tag content, and surface what you
            need — when you need it. No more &ldquo;read later&rdquo; guilt.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
            >
              Start for free
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              See how it works
            </Link>
          </div>
        </div>

        {/* Features */}
        <div id="features" className="mt-24 max-w-4xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3 p-6 rounded-xl border border-zinc-100">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 font-bold text-lg">
                1
              </div>
              <h3 className="font-semibold text-lg">One-click capture</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Save articles, PDFs, tweets, and videos with a single click. Our browser extension
                handles the rest.
              </p>
            </div>
            <div className="flex flex-col gap-3 p-6 rounded-xl border border-zinc-100">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 font-bold text-lg">
                2
              </div>
              <h3 className="font-semibold text-lg">AI extraction</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Automatically get summaries, key quotes, and action items. No manual effort — AI
                reads it so you don&apos;t have to.
              </p>
            </div>
            <div className="flex flex-col gap-3 p-6 rounded-xl border border-zinc-100">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 font-bold text-lg">
                3
              </div>
              <h3 className="font-semibold text-lg">Find it instantly</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Semantic search and auto-tagging build your personal knowledge graph. The right
                insight, right when you need it.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-sm text-zinc-500">
          <span>© 2026 Clipmark</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-zinc-900 transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-zinc-900 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
