import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement('input');
        input.value = PROFILE.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-blue-50/50 to-violet-50/60 p-8 shadow-lg shadow-slate-900/5 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Open to Software Engineering, Backend Development, and AI/ML Developer internships. Reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-magnetic="true"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-opacity hover:opacity-95"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-xs font-medium text-slate-500" aria-live="polite">
              {copied
                ? `Copied ${PROFILE.email} to your clipboard.`
                : PROFILE.email}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Linkedin className="h-4 w-4 text-blue-600" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
