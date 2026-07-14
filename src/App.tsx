import portrait from './assets/portrait.jpg'
import { Chat, LINKS } from './Chat'

/* Background doodles echo the 90s fleece in the photo. */
function Doodles() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <g fill="none" strokeWidth="3">
        <circle className="drift" cx="120" cy="140" r="38" stroke="#45c4ab" opacity="0.18" />
        <circle cx="1330" cy="720" r="55" stroke="#a06bde" opacity="0.14" />
        <circle className="drift-late" cx="1280" cy="120" r="16" stroke="#e8913a" opacity="0.22" />
        <path className="drift-late" d="M60 640 l40 -60 40 60 z" stroke="#e8913a" opacity="0.16" />
        <path d="M1150 820 l50 -75 50 75 z" stroke="#45c4ab" opacity="0.14" />
        <path
          className="drift"
          d="M200 810 q 25 -40 50 0 t 50 0"
          stroke="#a06bde"
          opacity="0.2"
        />
        <path d="M1240 380 q 25 -40 50 0 t 50 0" stroke="#45c4ab" opacity="0.16" />
        <rect
          className="drift"
          x="90"
          y="380"
          width="26"
          height="26"
          stroke="#a06bde"
          opacity="0.18"
          transform="rotate(20 103 393)"
        />
        <rect
          x="1370"
          y="480"
          width="20"
          height="20"
          stroke="#e8913a"
          opacity="0.18"
          transform="rotate(-15 1380 490)"
        />
      </g>
      <g fill="#45c4ab" opacity="0.14">
        <circle cx="360" cy="80" r="5" />
        <circle cx="1100" cy="60" r="4" />
        <circle cx="40" cy="860" r="5" />
        <circle cx="1420" cy="260" r="4" />
      </g>
    </svg>
  )
}

function Sidebar() {
  return (
    <aside className="flex shrink-0 flex-col items-center gap-8 lg:w-[21rem] lg:items-start">
      <div className="w-52 -rotate-3 rounded-xl bg-cream p-3 pb-11 shadow-2xl transition duration-300 hover:rotate-0 lg:w-60">
        <div className="overflow-hidden rounded-lg">
          <img
            src={portrait}
            alt="Tommaso Ferrari in front of an orange slatted wall"
            className="aspect-[5/6] w-full scale-125 object-cover object-top"
          />
        </div>
        <p className="mt-3 -mb-8 text-center font-mono text-xs text-ink/60">berlin · 13347</p>
      </div>
      <div className="text-center lg:text-left">
        <p className="font-mono text-sm text-teal">// full-stack engineer</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight lg:text-5xl">
          Tommaso Ferrari<span className="text-amber">.</span>
        </h1>
        <p className="mt-4 max-w-sm leading-relaxed text-muted">
          Full-stack developer with 5 years of experience. React/TypeScript front ends, NestJS
          back ends, and lately AI assistants built on Anthropic&apos;s Claude. Has shipped for
          clients like SAP and Microsoft.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
          <a
            href={LINKS.email}
            className="rounded-md bg-amber px-4 py-2 text-sm font-medium text-ink transition hover:brightness-110"
          >
            Get in touch
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-4 py-2 text-sm transition hover:border-amber hover:text-amber"
          >
            GitHub
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-4 py-2 text-sm transition hover:border-amber hover:text-amber"
          >
            LinkedIn
          </a>
        </div>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 font-mono text-xs text-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" /> open to full-stack roles
        </p>
      </div>
    </aside>
  )
}

export default function App() {
  return (
    <div className="relative min-h-dvh">
      <Doodles />
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 py-10 lg:min-h-dvh lg:flex-row lg:items-center lg:gap-14 lg:py-12">
        <Sidebar />
        <section className="w-full min-w-0 flex-1">
          <Chat />
          <p className="mt-3 text-center font-mono text-xs text-muted/70">
            the answers are scripted in React, there&apos;s no real AI behind this ·{' '}
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-amber"
            >
              source
            </a>
          </p>
        </section>
      </main>
    </div>
  )
}
