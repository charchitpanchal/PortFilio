import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AboutSkills() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section id="about" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              About
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Engineering Background &amp; Focus
            </h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-7">
                <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {PROFILE.aboutSummary.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-blue-50/40 to-violet-50/50 p-6 shadow-sm sm:p-8 lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-xl bg-blue-100/70 px-3 py-1.5 text-xs font-semibold text-blue-700">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    Education
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {PROFILE.university}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{PROFILE.duration}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-5">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-3.5">
                    <p className="text-xs font-medium text-slate-500">CGPA</p>
                    <p className="mt-0.5 font-display text-xl font-bold text-blue-700">
                      {PROFILE.cgpa}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-3.5">
                    <p className="flex items-center gap-1 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                      Location
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-violet-600 uppercase">
              Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Skills &amp; Capabilities
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: reducedMotion ? 0 : idx * 0.04 }}
                className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  {category.title}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
