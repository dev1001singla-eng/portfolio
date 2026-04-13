import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Globe,
  GraduationCap,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  Rocket,
  School,
  Server,
  Trophy,
} from 'lucide-react'

type DetailItem = {
  label: string
  value: string
}

type LinkItem = {
  label: string
  href: string
  icon: typeof Globe
}

type EducationItem = {
  school: string
  location: string
  detail: string
  period: string
}

type ProjectItem = {
  title: string
  stack: string
  description: string[]
  links?: { label: string; href: string }[]
}

type SkillGroup = {
  title: string
  items: string
}

const contactItems: DetailItem[] = [
  { label: 'Phone', value: '7015176071' },
  { label: 'Email', value: 'dev1001singla@gmail.com' },
  { label: 'Location', value: 'Greater Noida, India' },
]

const profileLinks: LinkItem[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dev-singla-183862302/',
    icon: Globe,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/dev1001singla-eng',
    icon: Globe,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Dev_1012/',
    icon: Code2,
  },
  {
    label: 'CodeChef',
    href: 'https://www.codechef.com/users/e23cseu1971',
    icon: Trophy,
  },
]

const education: EducationItem[] = [
  {
    school: 'Bennett University',
    location: 'Greater Noida',
    detail: 'B.Tech in Computer Science and Engineering | GPA: 8.07/10',
    period: '2023 - Present',
  },
  {
    school: 'Shiva Shiksha Sadan',
    location: 'Sonipat',
    detail: 'Class XII (CBSE) | 81%',
    period: '2023',
  },
  {
    school: 'Shiva Shiksha Sadan',
    location: 'Sonipat',
    detail: 'Class X (CBSE) | 83%',
    period: '2021',
  },
]

const skillGroups: SkillGroup[] = [
  { title: 'Languages', items: 'C/C++, JavaScript, HTML, CSS, SQL' },
  {
    title: 'Libraries/Frameworks',
    items: 'React.js, Node.js, Express.js, Tailwind CSS, Socket.io',
  },
  { title: 'Databases', items: 'MongoDB, MySQL, Redis' },
  {
    title: 'Tools & Platforms',
    items: 'Git/GitHub, Linux, VS Code, Docker, Jira, Cloudinary, Razorpay',
  },
  { title: 'Methodologies', items: 'Agile, Scrum, Kanban, SDLC' },
  {
    title: 'Core CS',
    items: 'Data Structures & Algorithms, OOPs, DBMS, Computer Networks, Operating Systems',
  },
  {
    title: 'Soft Skills',
    items:
      'Excellent verbal and written communication, stakeholder management, cross-functional collaboration, client-facing presentations, adaptability, problem-solving',
  },
  {
    title: 'Sales & Business',
    items:
      'Technical sales support, product demos, customer needs analysis, CRM tools, pipeline management, upselling, negotiation',
  },
]

const projects: ProjectItem[] = [
  {
    title: 'Job Portal',
    stack: 'React, Express, Node.js, MongoDB Atlas, Redux, ShadCN, Cloudinary',
    description: [
      'Developed a full-stack Job Portal using the MERN stack to enable seamless interaction between job seekers and recruiters.',
      'Designed a responsive UI with ShadCN, used Redux for centralized state management, and integrated Cloudinary for cloud file storage.',
      'Managed project delivery using Agile and Scrum methodology with Jira for task tracking across sprint cycles.',
    ],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/dev1001singla-eng/Job-Portal',
      },
    ],
  },
  {
    title: 'Grocery E-Commerce Website',
    stack: 'React, Express, Node.js, Tailwind CSS, MongoDB, Razorpay',
    description: [
      'Built a full-stack grocery platform with a dual user-seller portal for product management, stock tracking, and order fulfillment.',
      'Integrated Razorpay for secure payment processing and used MongoDB Atlas for scalable cloud storage.',
      'Applied React Context API for frontend state management and followed Kanban-based sprint planning for iterative delivery.',
    ],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/dev1001singla-eng/Shopping-site',
      },
    ],
  },
  {
    title: 'Real-Time Chat App',
    stack: 'React, Node.js, Socket.io, MongoDB, Passport.js, Express',
    description: [
      'Engineered a real-time messaging app using Socket.io for instant bidirectional communication between users.',
      'Implemented authentication with Passport.js (LocalStrategy) and session management using express-session and connect-mongo.',
      'Supported online user detection, persistent chat history, and a dark mode UI, while managing environment configuration with dotenv.',
    ],
  },
  {
    title: 'URL Shortener - SwiftLink',
    stack: 'React, Node.js, Express, MongoDB Atlas, Redis, Docker',
    description: [
      'Built a full-stack URL shortener with Redis caching via Docker for high-speed redirects and MongoDB Atlas for persistent storage.',
      'Architected a clean client-server structure with modular routes and models.',
      'Achieved sub-100ms response times on cached URLs for a faster user experience.',
    ],
  },
]

const achievements = [
  'Solved 100+ LeetCode problems with a 600+ contest rating, demonstrating strong DSA and problem-solving skills.',
  'Achieved a 2-Star rating on CodeChef, reflecting consistent competitive programming performance.',
  'Active GitHub contributor with multiple full-stack projects demonstrating end-to-end software development capability.',
]

function SectionHeading({
  icon: Icon,
  title,
  eyebrow,
}: {
  icon: typeof LayoutGrid
  title: string
  eyebrow: string
}) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300/80 text-slate-900 shadow-lg shadow-amber-950/10">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-black uppercase tracking-[0.08em] text-slate-950 sm:text-3xl">
          {title}
        </h2>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.22),_transparent_28%),linear-gradient(180deg,_#fffdf8_0%,_#fff8ef_42%,_#f7f1e8_100%)] text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.45)] backdrop-blur xl:p-10">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#f59e0b_0%,#f97316_45%,#0f172a_100%)]" />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
                <Rocket className="h-4 w-4" />
                Full-Stack Developer | Computer Science Student
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
                  Dev Singla
                </p>
                <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-7xl">
                  Building practical full-stack products with clean interfaces and solid backend logic.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  I&apos;m a B.Tech CSE student focused on modern web development, real-time systems,
                  and product-minded engineering. I enjoy shipping responsive React experiences,
                  reliable Node backends, and projects that solve real user problems.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {profileLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-4 rounded-[1.75rem] bg-slate-950 p-5 text-white shadow-2xl shadow-slate-950/20">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
                  Contact
                </p>
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-4 w-4 text-amber-300" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Phone</p>
                      <p className="text-sm font-medium text-slate-100">{contactItems[0].value}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-4 w-4 text-amber-300" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Email</p>
                      <a
                        href="mailto:dev1001singla@gmail.com"
                        className="text-sm font-medium text-slate-100 underline decoration-white/20 underline-offset-4"
                      >
                        dev1001singla@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 text-amber-300" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Location</p>
                      <p className="text-sm font-medium text-slate-100">{contactItems[2].value}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Focus Areas</p>
                  <p className="mt-3 text-lg font-semibold leading-snug text-slate-100">
                    MERN Apps, Real-Time Systems, DSA, Cloud-Ready Products
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Highlights</p>
                  <p className="mt-3 text-lg font-semibold leading-snug text-slate-100">
                    100+ LeetCode problems, 2-Star CodeChef, active project builder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mt-8 grid gap-8">
          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.28)] backdrop-blur xl:p-8">
            <SectionHeading icon={GraduationCap} title="Education" eyebrow="Academic Journey" />
            <div className="grid gap-4 md:grid-cols-3">
              {education.map((item) => (
                <article
                  key={`${item.school}-${item.period}`}
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <School className="h-5 w-5 text-amber-600" />
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-950">{item.school}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">{item.location}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.28)] backdrop-blur xl:p-8">
            <SectionHeading icon={Code2} title="Technical Skills" eyebrow="What I Work With" />
            <div className="grid gap-4 lg:grid-cols-2">
              {skillGroups.map((group) => (
                <article
                  key={group.title}
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-5"
                >
                  <h3 className="text-lg font-bold text-slate-950">{group.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{group.items}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.28)] backdrop-blur xl:p-8">
            <SectionHeading icon={BriefcaseBusiness} title="Projects" eyebrow="Selected Work" />
            <div className="grid gap-5 xl:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="group rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,250,252,0.9))] p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-black text-slate-950">{project.title}</h3>
                      <p className="mt-2 max-w-xl text-sm font-medium leading-7 text-slate-500">
                        {project.stack}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                      <Server className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {project.description.map((point) => (
                      <p key={point} className="text-sm leading-7 text-slate-600">
                        {point}
                      </p>
                    ))}
                  </div>

                  {project.links && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                        >
                          {link.label}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.28)] backdrop-blur xl:p-8">
              <SectionHeading
                icon={BookOpen}
                title="Research Publication"
                eyebrow="Cloud Computing"
              />
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="text-2xl font-black text-slate-950">Improving Storage in the Cloud</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
                  Cloud Storage | Storage Optimization
                </p>
                <p className="mt-5 text-sm leading-7 text-slate-600">
                  Explored advanced cloud storage optimization techniques including deduplication,
                  data compression, and tiered storage architectures to improve performance, reduce
                  cost, and maximize resource utilization.
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Proposed a unified framework for dynamic, workload-aware storage management and
                  analyzed real-world trade-offs in modern cloud platforms.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Cloud Storage',
                    'Deduplication',
                    'Data Compression',
                    'Storage Optimization',
                    'Cloud Computing',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_70px_-30px_rgba(15,23,42,0.28)] backdrop-blur xl:p-8">
              <SectionHeading icon={Award} title="Achievements" eyebrow="Competitive & Practical Growth" />
              <div className="space-y-4">
                {achievements.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white">
                        0{index + 1}
                      </div>
                      <p className="text-sm leading-7 text-slate-600">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
