import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

export const LINKS = {
  email: 'mailto:tommasoball@gmail.com',
  github: 'https://github.com/tomm1998',
  linkedin: 'https://www.linkedin.com/in/tommaso-ferrari-970460206',
}

type Topic =
  | 'experience'
  | 'person'
  | 'skills'
  | 'projects'
  | 'education'
  | 'volunteering'
  | 'contact'
  | 'everything'
  | 'greeting'
  | 'meta'
  | 'smalltalk'
  | 'fallback'

const CHIPS: { topic: Topic; label: string }[] = [
  { topic: 'experience', label: 'experience' },
  { topic: 'person', label: 'about him' },
  { topic: 'skills', label: 'skills' },
  { topic: 'projects', label: 'projects' },
  { topic: 'education', label: 'education & languages' },
  { topic: 'volunteering', label: 'volunteering' },
  { topic: 'contact', label: 'contact' },
  { topic: 'everything', label: 'show me everything' },
]

function matchTopic(q: string): Topic {
  const s = q.toLowerCase()
  if (/\b(contact|email|mail|hire|hiring|reach|phone|linkedin|github|cta)\b/.test(s))
    return 'contact'
  if (
    /\b(person|personality|team|teamwork|teammate|friendly|colleague|colleagues|culture|character|like as|himself|standup|stand-up|comedy|comedian|funny|jokes?)\b/.test(
      s,
    )
  )
    return 'person'
  if (/\b(experience|work|job|jobs|career|xu|role|company|companies)\b/.test(s))
    return 'experience'
  if (/\b(project|projects|thesis|app|website|site|portfolio)\b/.test(s)) return 'projects'
  if (
    /\b(education|degree|studied|study|university|school|language|languages|english|german|italian|french|certification|certifications|cert|certs)\b/.test(
      s,
    )
  )
    return 'education'
  if (/\b(volunteer|volunteering|scout|scouts|agesci|prison)\b/.test(s)) return 'volunteering'
  if (
    /\b(skill|skills|stack|tech|technologies|react|angular|typescript|nest|nestjs|node|frontend|backend|database|databases|graphql|claude|anthropic)\b/.test(
      s,
    )
  )
    return 'skills'
  if (/\b(everything|all|full|cv|resume|summary)\b/.test(s)) return 'everything'
  if (/\b(real|llm|model|gpt|sentient|robot|bot|human|alive)\b/.test(s) || s.includes('ai?'))
    return 'meta'
  if (/\b(pizza|pasta|tortellini|coffee|beer|food|berlin|hobby|hobbies|music|fun)\b/.test(s))
    return 'smalltalk'
  if (/\b(hi|hello|hey|ciao|hallo|salut|moin)\b/.test(s)) return 'greeting'
  return 'fallback'
}

function Label({ children }: { children: string }) {
  return (
    <p className="mb-2 font-mono text-[11px] tracking-[0.2em] text-amber uppercase">{children}</p>
  )
}

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-line bg-ink/50 px-2.5 py-0.5 font-mono text-xs text-cream/90">
      {children}
    </span>
  )
}

function Card({ accent, children }: { accent?: boolean; children: ReactNode }) {
  return (
    <div
      className={`rounded-lg border p-4 ${accent ? 'border-teal/40 bg-teal/5' : 'border-line bg-ink/40'}`}
    >
      {children}
    </div>
  )
}

function CardHead({ title, when }: { title: string; when: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <p className="font-semibold">{title}</p>
      <p className="font-mono text-xs text-muted">{when}</p>
    </div>
  )
}

function ExperienceAnswer() {
  return (
    <div className="space-y-3">
      <p>
        He has 5 years of experience: first at a small agency in Bologna, since 2022 at XU Group
        in Berlin.
      </p>
      <Card accent>
        <CardHead title="Full-Stack Engineer · XU Group GmbH — Berlin" when="Oct 2022 – now" />
        <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-muted">
          <p>
            He built a B2B e-learning platform from the first commit to production, and it&apos;s
            still running today: Angular + TypeScript in an Nx monorepo, NestJS + MongoDB, REST
            and GraphQL APIs, CI/CD on Azure DevOps. He also worked on projects for{' '}
            <strong className="text-cream">SAP and Microsoft</strong>, and takes care of
            onboarding and mentoring new developers.
          </p>
          <p>
            Right now he&apos;s building a new{' '}
            <strong className="text-teal">AI learning platform</strong>: a React + TypeScript SPA
            (Vite, TanStack Router, Tailwind), a NestJS + PostgreSQL back end with a typed GraphQL
            API, and AI assistants, all in a Bun + Turborepo
            monorepo.
          </p>
        </div>
      </Card>
      <Card>
        <CardHead
          title="Full-Stack Engineer · System Service srl — Bologna"
          when="Oct 2021 – Aug 2022"
        />
        <p className="mt-2 text-sm leading-relaxed text-muted">
          His first job: a small agency that builds hospital software. The team was small, so he
          did a bit of everything. React front ends, PHP and Java back ends, PostgreSQL.
        </p>
      </Card>
    </div>
  )
}

function PersonAnswer() {
  return (
    <div className="space-y-2.5">
      <p>
        Colleagues would say he&apos;s friendly and easy to work with. He likes working in a
        team: at XU he&apos;s the one who onboards and mentors the new developers.
      </p>
      <p>
        Outside of work he does standup comedy. After a few open mics, a live demo in front of a
        client doesn&apos;t scare you much.
      </p>
    </div>
  )
}

const SKILL_GROUPS: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['React', 'React Native', 'Angular', 'TypeScript'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'PHP', 'Java'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Oracle SQL'] },
  { label: 'APIs & Data', items: ['GraphQL', 'REST', 'JSON', 'XML'] },
  { label: 'AI', items: ['Claude (Anthropic API)', 'AI-assistant integration'] },
  { label: 'Tooling', items: ['Nx', 'Turborepo', 'Bun', 'Azure DevOps', 'Git'] },
]

function SkillsAnswer() {
  return (
    <div className="space-y-3">
      <p>
        Here&apos;s what he works with. React and TypeScript every day, NestJS on the back end:
      </p>
      {SKILL_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 font-mono text-[11px] tracking-widest text-teal uppercase">
            {group.label}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProjectsAnswer() {
  return (
    <div className="space-y-3">
      <Card>
        <CardHead title="B.Sc. thesis — React Native e-commerce app" when="2022" />
        <p className="mt-2 text-sm leading-relaxed text-muted">
          His engineering thesis: an Expo-based marketplace app for second-hand products, where
          you swipe full-screen between listings instead of scrolling a grid. Designed, built and
          shipped on his own.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag>React Native</Tag>
          <Tag>Expo</Tag>
          <Tag>TypeScript</Tag>
        </div>
      </Card>
      <Card>
        <CardHead title="This website" when="2026" />
        <p className="mt-2 text-sm leading-relaxed text-muted">
          This page. The answers are scripted in React, there&apos;s no model behind it. The code
          is on his GitHub.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag>React</Tag>
          <Tag>Vite</Tag>
          <Tag>Tailwind v4</Tag>
        </div>
      </Card>
    </div>
  )
}

const LANGUAGES = [
  { name: 'Italian', level: 'native', pct: 100 },
  { name: 'English', level: 'C1', pct: 82 },
  { name: 'German', level: 'B1', pct: 55 },
  { name: 'French', level: 'B1', pct: 55 },
]

function EducationAnswer() {
  return (
    <div className="space-y-4">
      <div>
        <Label>Education</Label>
        <Card>
          <CardHead title="B.Sc. Computer Engineering" when="2018 – 2022" />
          <p className="text-sm text-muted">University of Bologna, Italy</p>
        </Card>
      </div>
      <div>
        <Label>Languages</Label>
        <div className="space-y-2">
          {LANGUAGES.map((lang) => (
            <div key={lang.name} className="flex items-center gap-3">
              <span className="w-16 text-sm">{lang.name}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal to-grape"
                  style={{ width: `${lang.pct}%` }}
                />
              </div>
              <span className="w-12 text-right font-mono text-xs text-muted">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Label>Certifications</Label>
        <p className="text-sm leading-relaxed">
          <a
            className="underline decoration-line underline-offset-4 hover:text-teal"
            href="https://www.hackerrank.com/certificates/acc233b04277"
            target="_blank"
            rel="noreferrer"
          >
            JavaScript (Basic)
          </a>{' '}
          and{' '}
          <a
            className="underline decoration-line underline-offset-4 hover:text-teal"
            href="https://www.hackerrank.com/certificates/2178cc20f12c"
            target="_blank"
            rel="noreferrer"
          >
            REST API (Intermediate)
          </a>{' '}
          — HackerRank, Feb 2022.
        </p>
      </div>
    </div>
  )
}

function VolunteeringAnswer() {
  return (
    <div className="space-y-3">
      <p>Before software he spent a few years volunteering in Bologna:</p>
      <Card>
        <CardHead title="AGESCI — Italian scout organization, Bologna" when="2016 – 2020" />
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Organized camps and activities for children and teenagers; led small teams of volunteers
          across local non-profits.
        </p>
      </Card>
      <Card>
        <CardHead title="Juvenile prison &ldquo;Il Pratello&rdquo;, Bologna" when="2017 – 2018" />
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Organized educational activities for inmates in collaboration with social services.
        </p>
      </Card>
    </div>
  )
}

function ContactAnswer() {
  return (
    <div className="space-y-3">
      <p>He&apos;s in Berlin and open to full-stack roles. The best way is email:</p>
      <div className="flex flex-wrap gap-2">
        <a
          href={LINKS.email}
          className="rounded-md bg-amber px-4 py-2 font-medium text-ink transition hover:brightness-110"
        >
          tommasoball@gmail.com
        </a>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-line px-4 py-2 transition hover:border-amber hover:text-amber"
        >
          GitHub
        </a>
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-line px-4 py-2 transition hover:border-amber hover:text-amber"
        >
          LinkedIn
        </a>
      </div>
    </div>
  )
}

function EverythingAnswer() {
  return (
    <div className="space-y-6">
      <p>Here&apos;s everything:</p>
      <ExperienceAnswer />
      <PersonAnswer />
      <ProjectsAnswer />
      <SkillsAnswer />
      <EducationAnswer />
      <VolunteeringAnswer />
      <ContactAnswer />
    </div>
  )
}

function renderAnswer(topic: Topic): ReactNode {
  switch (topic) {
    case 'experience':
      return <ExperienceAnswer />
    case 'person':
      return <PersonAnswer />
    case 'skills':
      return <SkillsAnswer />
    case 'projects':
      return <ProjectsAnswer />
    case 'education':
      return <EducationAnswer />
    case 'volunteering':
      return <VolunteeringAnswer />
    case 'contact':
      return <ContactAnswer />
    case 'everything':
      return <EverythingAnswer />
    case 'greeting':
      return <p>Ciao! 👋 What do you want to know? The suggestions below are a good start.</p>
    case 'meta':
      return (
        <p>
          No, I&apos;m just scripted React. Tommaso builds real ones at work, with
          Anthropic&apos;s Claude. Ask about his <em>experience</em> if you&apos;re curious.
        </p>
      )
    case 'smalltalk':
      return (
        <p>
          He&apos;s from Bologna, so food is a serious topic. If you&apos;d rather talk over a
          coffee in Berlin, <em>contact</em> has his email.
        </p>
      )
    default:
      return (
        <p>
          Sorry, I only know Tommaso&apos;s CV. Try one of the suggestions below, or ask about
          his experience, skills, projects, education, volunteering or contact.
        </p>
      )
  }
}

type Message = { id: number; role: 'user' | 'assistant'; node: ReactNode }

function Avatar() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal to-grape font-mono text-xs font-bold text-ink">
      TF
    </div>
  )
}

function Bubble({ message }: { message: Message }) {
  if (message.role === 'user') {
    return (
      <div className="msg-in flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-amber px-4 py-2.5 font-medium text-ink">
          {message.node}
        </div>
      </div>
    )
  }
  return (
    <div className="msg-in flex items-end gap-2.5">
      <Avatar />
      <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-panel px-4 py-3 leading-relaxed">
        {message.node}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="msg-in flex items-end gap-2.5">
      <Avatar />
      <div className="flex gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-panel px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" />
        ))}
      </div>
    </div>
  )
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      node: (
        <p>
          Ciao! 👋 I&apos;m Tommaso&apos;s portfolio. He builds AI assistants at work, so his CV
          became one. Ask me anything about him, or use the suggestions below.
        </p>
      ),
    },
  ])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const nextId = useRef(1)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const ask = (text: string, topic: Topic = matchTopic(text)) => {
    setMessages((prev) => [...prev, { id: nextId.current++, role: 'user', node: text }])
    setTyping(true)
    window.setTimeout(
      () => {
        setMessages((prev) => [
          ...prev,
          { id: nextId.current++, role: 'assistant', node: renderAnswer(topic) },
        ])
        setTyping(false)
      },
      500 + Math.random() * 400,
    )
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    ask(text)
  }

  return (
    <div className="flex h-[38rem] max-h-[80dvh] flex-col overflow-hidden rounded-2xl border border-line bg-ink/60 shadow-2xl backdrop-blur">
      <header className="flex items-center gap-3 border-b border-line bg-panel px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-amber/80" />
          <span className="h-3 w-3 rounded-full bg-grape/80" />
          <span className="h-3 w-3 rounded-full bg-teal/80" />
        </div>
        <p className="font-mono text-sm text-muted">tommaso-ferrari · ask-my-cv</p>
        <p className="ml-auto flex items-center gap-1.5 font-mono text-xs text-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" /> online
        </p>
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        className="chat-scroll flex-1 space-y-4 overflow-y-auto p-4 md:p-5"
      >
        {messages.map((message) => (
          <Bubble key={message.id} message={message} />
        ))}
        {typing && <TypingIndicator />}
      </div>

      <div className="border-t border-line bg-panel/60 p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {CHIPS.map((chip) => (
            <button
              key={chip.topic}
              type="button"
              onClick={() => ask(chip.label, chip.topic)}
              className="cursor-pointer rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition hover:border-teal hover:text-teal"
            >
              {chip.label}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="ask about experience, skills, tortellini…"
            aria-label="Ask a question"
            className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3.5 py-2.5 font-mono text-sm outline-none placeholder:text-muted/60 focus:border-amber"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-amber px-4 font-mono text-sm font-bold text-ink transition hover:brightness-110"
          >
            ↵
          </button>
        </form>
      </div>
    </div>
  )
}
