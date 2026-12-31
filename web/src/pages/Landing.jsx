import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BrandMark from '../components/BrandMark';


const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const chapters = [
  { num: '01', title: 'The Salt Wharf', words: '2,140', active: false },
  { num: '02', title: 'A Second Letter', words: '1,890', active: false },
  { num: '03', title: 'The Harbour at Dusk', words: '1,842', active: true },
  { num: '04', title: 'Northbound Train', words: '620', active: false },
];

const indexItems = [
  {
    num: '01',
    title: 'Real-time co-authoring',
    body: 'Edit chapters side by side with live colored cursors and conflict-free Yjs syncing—no emailing versioned drafts back and forth.',
  },
  {
    num: '02',
    title: 'Protected manuscripts',
    body: 'Keep unpublished books behind authenticated accounts and Row Level Security instead of leaving open links on the web.',
  },
  {
    num: '03',
    title: 'Precision UI, bookish page',
    body: 'Satoshi keeps navigation, outlines, and metadata sharp while Newsreader gives your actual manuscript calm, literary rhythm.',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-bone text-ink selection:bg-forest-wash selection:text-forest">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-bone/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
      <BrandMark size="sm" />
        <span className="text-[17px] font-bold tracking-[-0.02em] text-ink">
          CoFolio
        </span>
      </Link>

          <nav className="flex items-center gap-5 text-sm font-medium">
            <Link
              to="/login"
              className="text-muted transition hover:text-ink"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-bone transition hover:bg-forest-hover"
            >
              Start writing
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-6 pt-20 pb-24">
        <section className="max-w-3xl">
          <motion.p
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-xs font-medium uppercase tracking-[0.14em] text-forest"
          >
            Collaborative Writing Studio
          </motion.p>

          <motion.h1
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={0.06}
            className="mt-4 text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-ink sm:text-6xl"
          >
            Write books together in a room built for focus.
          </motion.h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={0.12}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            CoFolio gives authors, ghostwriters, and editors a quiet manuscript
            workspace with real-time presence, clean chapter organization, and
            private cloud storage.
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-md bg-forest px-5 py-3 text-sm font-medium text-bone transition hover:bg-forest-hover"
            >
              Create a folio
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 rounded-md border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink transition hover:border-ink/30"
            >
              Preview workspace
            </Link>
          </motion.div>
        </section>

        {/* Centerpiece Studio Preview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-lg border border-hairline bg-white"
        >
          {/* Studio Top Chrome */}
          <div className="flex items-center justify-between border-b border-hairline bg-bone/50 px-5 py-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-ink">
                The Salt Meridian
              </span>
              <span className="text-hairline">/</span>
              <span className="text-muted">Chapter 03</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                <span className="font-medium">2 active</span>
              </div>
              <div className="flex -space-x-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-[10px] font-semibold text-bone ring-2 ring-white">
                  A
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-bone ring-2 ring-white">
                  M
                </span>
              </div>
            </div>
          </div>

          {/* Studio Split View */}
          <div className="grid md:grid-cols-12">
            {/* Sidebar (Satoshi UI) */}
            <aside className="border-b border-hairline bg-bone/30 p-4 md:col-span-3 md:border-r md:border-b-0">
              <p className="px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Chapters
              </p>
              <ul className="space-y-0.5 text-sm">
                {chapters.map((ch) => (
                  <li
                    key={ch.num}
                    className={`flex items-center justify-between rounded-md px-2.5 py-2 transition ${
                      ch.active
                        ? 'bg-forest-wash font-medium text-forest'
                        : 'text-muted'
                    }`}
                  >
                    <span className="truncate">
                      <span className="mr-2 font-mono text-[11px] opacity-65">
                        {ch.num}
                      </span>
                      {ch.title}
                    </span>
                    <span className="ml-2 font-mono text-[10px] opacity-60">
                      {ch.words}
                    </span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Manuscript Canvas (Newsreader Serif) */}
            <article className="px-6 py-10 sm:px-14 sm:py-14 md:col-span-9">
              <div className="mx-auto max-w-xl">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  Chapter Three
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-ink">
                  The Harbour at Dusk
                </h2>

                <div className="mt-7 space-y-5 font-serif text-[17px] leading-[1.8] text-ink/90">
                  <p>
                    Rain tapped against the study glass while Mara laid the two
                    drafts side by side under the brass lamp. Every margin was
                    crowded with arrows pointing back to the night the ferry
                    missed the tide.
                  </p>
                  <p className="relative">
                    &ldquo;If we move the letter into act two,&rdquo; she
                    wrote, pausing to listen to the harbour bell, &ldquo;the
                    twist finally earns its silence.&rdquo;
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1.1 }}
                      className="ml-1 inline-block h-[18px] w-[2px] translate-y-[3px] bg-forest"
                    />
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-hairline pt-4 font-sans text-xs text-muted">
                  <span>Synced · Saved to folio</span>
                  <span className="font-mono">1,842 words</span>
                </div>
              </div>
            </article>
          </div>
        </motion.section>

        {/* Ruled Editorial Index */}
        <section className="mt-20 grid border-t border-hairline md:grid-cols-3">
          {indexItems.map((item, idx) => (
            <motion.div
              key={item.num}
              variants={rise}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={idx * 0.06}
              className={`py-8 md:py-10 ${
                idx !== 0 ? 'border-t border-hairline md:border-t-0 md:border-l md:pl-8' : ''
              } ${idx < indexItems.length - 1 ? 'md:pr-8' : ''}`}
            >
              <span className="font-mono text-xs text-forest">{item.num}</span>
              <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </motion.div>
          ))}
        </section>
      </main>
    </div>
  );
}
