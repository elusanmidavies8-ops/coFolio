import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Feather,
  Users,
  ShieldCheck,
  Image as ImageIcon,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  {
    icon: Users,
    title: 'Real-time co-authoring',
    description:
      'Write chapters side by side with live colored cursors and conflict-free syncing[Gno emailing drafts back and forth.',
  },
  {
    icon: ImageIcon,
    title: 'Notion-style visuals',
    description:
      'Drop images, headings, and calm typography into your manuscript so scenes feel alive while you draft.',
  },
  {
    icon: ShieldCheck,
    title: 'Protected manuscripts',
    description:
      'Keep unpublished novels behind accounts and shared folios instead of leaving links open to anyone.',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f8f6f1] text-stone-900 selection:bg-amber-200/70">
      {/* Top Nav */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f8f6f1]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-50 shadow-sm">
              <Feather className="h-4 w-4" />
            </span>
            <span className="text-lg font-semibold tracking-tight">CoFolio</span>
          </Link>

          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link
              to="/login"
              className="rounded-lg px-3.5 py-2 text-stone-700 transition hover:bg-stone-200/60"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-stone-50 shadow-sm transition hover:bg-stone-800"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-6 pt-16 pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-100/70 px-3.5 py-1 text-xs font-medium text-amber-950"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Collaborative writing studio for authors
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-stone-900 sm:text-6xl"
            >
              Write books and novels together without losing a single line.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg"
            >
              CoFolio gives ghostwriters, co-authors, and editors a calm,
              paper-like workspace with live presence, clean typography, and
              saved chapters.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-stone-50 shadow-md transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Start your first folio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/app"
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
              >
                Preview workspace
              </Link>
            </motion.div>
          </div>

          {/* Animated Manuscript Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-stone-400">
                    Chapter 04
                  </p>
                  <h2 className="font-serif text-lg font-semibold text-stone-900">
                    The Harbour at Dusk
                  </h2>
                </div>
                <div className="flex -space-x-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-[11px] font-semibold text-white ring-2 ring-white">
                    A
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[11px] font-semibold text-white ring-2 ring-white">
                    T
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-3.5 font-serif text-sm leading-7 text-stone-700">
                <p>
                  Rain tapped against the study glass while Mara compared the
                  two timelines side by side.
                </p>
                <p className="relative">
                  <motion.span
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{ repeat: Infinity, duration: 1.3 }}
                    className="mr-1 inline-block h-4 w-0.5 translate-y-0.5 bg-blue-600"
                  />
                  &ldquo;If we move the letter to act two,&rdquo; she typed,
                  &ldquo;the twist actually lands.&rdquo;
                </p>
                <div className="rounded-xl border border-stone-200/80 bg-stone-50 px-4 py-3 font-sans text-xs text-stone-500">
                  Saved to folio  1,842 words  2 co-authors active
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <section className="mt-24 grid gap-6 md:grid-cols-3">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={idx * 0.08}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-900">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
