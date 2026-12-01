import { Component, Suspense, lazy, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Cpu, FileDown, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroScene = lazy(() => import('./HeroScene'));

interface SceneErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <SceneFallback />;
    }
    return this.props.children;
  }
}

function SceneFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-blue-50/80 via-white to-violet-50/80 p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md">
        <Cpu className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="font-display text-sm font-semibold text-slate-800">
        Systems · AI &amp; ML · Developer Tools
      </p>
    </div>
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle light-theme ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/35 via-indigo-200/25 to-violet-200/35 blur-3xl"
      />

      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />
            {PROFILE.title}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              data-cursor-magnetic="true"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-opacity hover:opacity-95"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <FileDown className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <Linkedin className="h-4 w-4 text-blue-600" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="relative mx-auto h-[280px] w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200/80 bg-white/65 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:h-[360px] lg:max-w-[400px]">
            <SceneErrorBoundary>
              <Suspense fallback={<SceneFallback />}>
                <HeroScene reducedMotion={reducedMotion} />
              </Suspense>
            </SceneErrorBoundary>
            <div className="pointer-events-none absolute inset-x-0 bottom-3 text-center">
              <span className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-500 backdrop-blur-sm">
                Interactive 3D Core · Move cursor
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
