import portrait from './assets/portrait.jpg'

const LINKS = {
  email: 'mailto:tommasoball@gmail.com',
  github: 'https://github.com/tomm1998',
  linkedin: 'https://www.linkedin.com/in/tommaso-ferrari-970460206',
}

const SKILLS: { label: string; items: string }[] = [
  { label: 'Frontend', items: 'React · React Native · Angular · TypeScript' },
  { label: 'Backend', items: 'Node.js · NestJS · Express · PHP · Java' },
  { label: 'Databases', items: 'PostgreSQL · MySQL · MongoDB · Oracle SQL' },
  { label: 'APIs & Data', items: 'GraphQL · REST · JSON · XML' },
  { label: 'AI', items: 'Claude (Anthropic API) · AI-assistant integration' },
  { label: 'Tooling', items: 'Nx · Turborepo · Bun · Azure DevOps · Git' },
]

const LANGUAGES = [
  { name: 'Italian', level: 'native' },
  { name: 'English', level: 'C1' },
  { name: 'German', level: 'B1' },
  { name: 'French', level: 'B1' },
]

const CERTIFICATIONS = [
  {
    name: 'JavaScript (Basic)',
    issuer: 'HackerRank',
    date: 'Feb 2022',
    url: 'https://www.hackerrank.com/certificates/acc233b04277',
  },
  {
    name: 'REST API (Intermediate)',
    issuer: 'HackerRank',
    date: 'Feb 2022',
    url: 'https://www.hackerrank.com/certificates/2178cc20f12c',
  },
]

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="mb-8 flex items-center gap-4 font-mono text-sm tracking-[0.25em] text-amber uppercase">
      {children}
      <span className="h-px flex-1 bg-line" />
    </h2>
  )
}

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-muted">
      {children}
    </span>
  )
}

function Hero() {
  return (
    <header className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-6 pt-20 pb-24 md:flex-row md:items-center md:gap-16 md:pt-32">
      <div className="flex-1">
        <p className="mb-4 font-mono text-sm text-teal">Berlin, Germany</p>
        <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Tommaso Ferrari</h1>
        <p className="mt-3 text-2xl text-amber">Full-Stack Engineer</p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted">
          I ship products end-to-end for enterprise clients like SAP and Microsoft —
          React/TypeScript front ends, Node.js/NestJS back ends, and most recently AI assistants
          powered by Anthropic&apos;s Claude.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={LINKS.email}
            className="rounded-md bg-amber px-5 py-2.5 font-medium text-ink transition hover:brightness-110"
          >
            Get in touch
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-5 py-2.5 text-cream transition hover:border-amber hover:text-amber"
          >
            GitHub
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-5 py-2.5 text-cream transition hover:border-amber hover:text-amber"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <img
        src={portrait}
        alt="Tommaso Ferrari"
        className="h-44 w-44 rounded-2xl border-2 border-amber/60 object-cover object-top shadow-[0_0_60px_-15px_var(--color-amber)] md:h-64 md:w-64"
      />
    </header>
  )
}

function Experience() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading>Experience</SectionHeading>
      <div className="space-y-12 border-l border-line pl-8">
        <article className="relative">
          <span className="absolute top-2 -left-[37px] h-2.5 w-2.5 rounded-full bg-amber" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold">Full-Stack Engineer · XU Group GmbH</h3>
            <p className="font-mono text-sm text-muted">Oct 2022 – present · Berlin</p>
          </div>
          <div className="mt-4 rounded-lg border border-teal/30 bg-panel p-4 leading-relaxed">
            <p>
              Currently building a new <strong className="text-teal">AI learning platform</strong>{' '}
              — React + TypeScript SPA (Vite, TanStack Router, Tailwind), NestJS + PostgreSQL back
              end with a typed GraphQL API, and AI assistants powered by Anthropic&apos;s Claude,
              in a Bun + Turborepo monorepo.
            </p>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-amber">
            <li>
              Developed a B2B e-learning platform from scratch, now live in production — Angular +
              TypeScript in an Nx monorepo, NestJS + MongoDB back end, REST &amp; GraphQL APIs,
              CI/CD on Azure DevOps.
            </li>
            <li>
              Worked across several projects and product teams, delivering for enterprise clients
              including SAP and Microsoft.
            </li>
            <li>
              Responsible for onboarding and mentoring new developers in an agile environment.
            </li>
          </ul>
        </article>
        <article className="relative">
          <span className="absolute top-2 -left-[37px] h-2.5 w-2.5 rounded-full bg-amber" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold">Full-Stack Engineer · System Service srl</h3>
            <p className="font-mono text-sm text-muted">Oct 2021 – Aug 2022 · Bologna</p>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-amber">
            <li>
              Built and maintained multiple client projects in a small agency, mostly hospital
              software.
            </li>
            <li>React, PHP, Java and PostgreSQL.</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading>Projects</SectionHeading>
      <article className="rounded-lg border border-line bg-panel p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold">B.Sc. thesis — React Native e-commerce app</h3>
          <p className="font-mono text-sm text-muted">2022</p>
        </div>
        <p className="mt-3 leading-relaxed text-muted">
          Expo-based marketplace app for second-hand products, with full-screen swipe navigation
          between listings — designed, built and shipped solo.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Tag>React Native</Tag>
          <Tag>Expo</Tag>
          <Tag>TypeScript</Tag>
        </div>
      </article>
    </section>
  )
}

function Skills() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading>Skills</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group) => (
          <div key={group.label} className="rounded-lg border border-line bg-panel p-5">
            <p className="mb-2 font-mono text-xs tracking-widest text-teal uppercase">
              {group.label}
            </p>
            <p className="leading-relaxed">{group.items}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Background() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading>Education & More</SectionHeading>
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="mb-4 font-semibold text-amber">Education</h3>
          <p className="font-medium">B.Sc. Computer Engineering</p>
          <p className="text-sm text-muted">University of Bologna · 2018 – 2022</p>
          <p className="mt-4 font-medium">Language high-school diploma</p>
          <p className="text-sm text-muted">Liceo Copernico, Bologna · 2012 – 2018</p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-amber">Languages</h3>
          <ul className="space-y-2">
            {LANGUAGES.map((lang) => (
              <li key={lang.name} className="flex justify-between border-b border-line pb-2">
                <span>{lang.name}</span>
                <span className="font-mono text-sm text-muted">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-amber">Certifications</h3>
          <ul className="space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline decoration-line underline-offset-4 transition hover:text-teal"
                >
                  {cert.name}
                </a>
                <p className="text-sm text-muted">
                  {cert.issuer} · {cert.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Volunteering() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading>Volunteering</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-lg border border-line bg-panel p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-semibold">AGESCI — Italian scout organization</h3>
            <p className="font-mono text-sm text-muted">2016 – 2020</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Organized camps and activities for children and teenagers; led small teams of
            volunteers across local non-profits in Bologna.
          </p>
        </article>
        <article className="rounded-lg border border-line bg-panel p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-semibold">Juvenile prison &ldquo;Il Pratello&rdquo;</h3>
            <p className="font-mono text-sm text-muted">2017 – 2018</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Organized educational activities for inmates in collaboration with social services.
          </p>
        </article>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Let&apos;s work together</h2>
        <p className="max-w-md text-muted">
          Open to full-stack roles — happy to talk about React, NestJS, or building products with
          AI.
        </p>
        <a
          href={LINKS.email}
          className="rounded-md bg-amber px-6 py-3 font-medium text-ink transition hover:brightness-110"
        >
          tommasoball@gmail.com
        </a>
        <div className="flex gap-6 font-mono text-sm text-muted">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-amber">
            GitHub
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-amber">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Background />
      <Volunteering />
      <Footer />
    </main>
  )
}
