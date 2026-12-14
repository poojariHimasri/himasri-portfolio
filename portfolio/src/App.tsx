import { useEffect, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Github, Linkedin, Code2, Mail, Phone, Download, Sun, Moon, Menu, X, ArrowUp, ArrowUpRight, Server, Layout, Database, Network, Wrench, Award, GraduationCap, ImageIcon } from 'lucide-react'
import { profile, skills, projects, certs } from './data'
import Contact from './Contact'

const icons = { code: Code2, server: Server, layout: Layout, db: Database, net: Network, tool: Wrench }
const nav = ['About', 'Education', 'Skills', 'Projects', 'Certifications', 'Contact']

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>{children}</motion.div>
}
function Heading({ no, children }: { no: string; children: ReactNode }) {
  return <Reveal className="mb-12"><p className="mb-3 text-sm tracking-widest text-blue">{no}</p>
    <h2 className="text-4xl font-bold tracking-tight md:text-6xl">{children}</h2></Reveal>
}

export default function App() {
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light')
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(false)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => { document.documentElement.classList.toggle('light', light); localStorage.setItem('theme', light ? 'light' : 'dark') }, [light])
  useEffect(() => { const f = () => setTop(window.scrollY > 600); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  const socials = [{ l: 'GitHub', h: profile.github, i: Github }, { l: 'LinkedIn', h: profile.linkedin, i: Linkedin }, { l: 'LeetCode', h: profile.leetcode, i: Code2 }]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <motion.div style={{ scaleX: bar }} className="fixed left-0 top-0 z-50 h-0.5 w-full origin-left bg-gradient-to-r from-blue to-violet" />
      <header className="fixed top-0 z-40 w-full border-b border-line/60 bg-bg/80 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between">
          <a href="#top" className="font-bold tracking-tight">PH<span className="text-blue">.</span></a>
          <nav className="hidden gap-7 text-sm text-mute md:flex">
            {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-fg">{n}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button aria-label="Toggle theme" onClick={() => setLight(!light)} className="rounded-full border border-line p-2 hover:border-blue">{light ? <Moon size={16} /> : <Sun size={16} />}</button>
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-full border border-line p-2 md:hidden">{open ? <X size={16} /> : <Menu size={16} />}</button>
          </div>
        </div>
        {open && <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="container-x flex flex-col gap-4 border-t border-line/60 py-5 md:hidden">
          {nav.map(n => <a key={n} onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="text-lg">{n}</a>)}
        </motion.nav>}
      </header>

      <main id="top">
        <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-6 text-sm tracking-widest text-blue">THE DIGITAL ENGINEER</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
                className="text-6xl font-bold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl">POOJARI<br /><span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">HIMASRI</span></motion.h1>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <p className="mt-8 text-xl font-medium md:text-2xl">Building Secure &amp; Meaningful Digital Experiences.</p>
                <p className="mt-4 max-w-xl text-mute">An aspiring Full Stack Developer passionate about creating modern web applications, solving real-world problems and exploring secure technology solutions.</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#projects" className="btn btn-primary">View Projects <ArrowUpRight size={16} /></a>
                  <a href="/resume.pdf" download="Poojari_Himasri_Resume.pdf" className="btn"><Download size={16} /> Download Resume</a>
                  <a href="#contact" className="btn">Contact Me</a>
                </div>
                <div className="mt-6 flex gap-3">
                  {socials.map(({ l, h, i: I }) => <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={l} className="btn !px-3 !py-3"><I size={18} /></a>)}
                </div>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.7 }} className="hidden lg:block">
              {/* Replace this placeholder with <img src="/profile.jpg" alt="Poojari Himasri" /> */}
              <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line bg-card/60 text-mute">
                <ImageIcon size={36} /><span className="text-sm">Profile photo placeholder</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-28"><div className="container-x">
          <Heading no="01 / ABOUT">Engineer in the making.</Heading>
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <Reveal><p className="text-lg leading-relaxed text-mute">I am a Computer Science Engineering student specializing in Cyber Security. I enjoy turning ideas into working web applications, from the Flask backend and database layer to a clean React frontend, with security considered from the start.</p>
              <p className="mt-5 text-lg leading-relaxed text-mute">I learn by building, and I keep sharpening my problem-solving through continuous practice.</p></Reveal>
            <Reveal delay={0.15} className="flex flex-wrap content-start gap-2">
              {['Full-stack development', 'Python & Flask', 'Frontend development', 'Database integration', 'Secure authentication', 'Cybersecurity fundamentals', 'Problem solving', 'Continuous learning'].map(t => <span key={t} className="chip">{t}</span>)}
            </Reveal>
          </div>
        </div></section>

        <section id="education" className="py-28"><div className="container-x">
          <Heading no="02 / EDUCATION">Academic foundation.</Heading>
          <Reveal><div className="relative rounded-3xl border border-line bg-card p-8 md:p-12">
            <GraduationCap className="mb-6 text-blue" size={32} />
            <h3 className="text-2xl font-bold md:text-3xl">Rajeev Gandhi Memorial College of Engineering and Technology, Nandyal</h3>
            <p className="mt-3 text-lg text-mute">Bachelor of Technology · Computer Science &amp; Engineering (Cyber Security)</p>
            <div className="mt-6 flex gap-3"><span className="chip">2023 – 2027</span><span className="chip">GPA 8.10</span></div>
          </div></Reveal>
        </div></section>

        <section id="skills" className="py-28"><div className="container-x">
          <Heading no="03 / SKILLS">Technical toolkit.</Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => { const I = icons[s.icon as keyof typeof icons]; return (
              <Reveal key={s.title} delay={i * 0.06}><div className="h-full rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-blue">
                <I className="mb-5 text-violet" size={26} /><h3 className="mb-4 font-bold">{s.title}</h3>
                <div className="flex flex-wrap gap-2">{s.items.map(t => <span key={t} className="chip">{t}</span>)}</div></div></Reveal>) })}
          </div>
        </div></section>

        <section id="projects" className="py-28"><div className="container-x">
          <Heading no="04 / PROJECTS">Selected work.</Heading>
          <div className="space-y-20">
            {projects.map((p, idx) => (
              <Reveal key={p.no}><article className="grid gap-8 rounded-3xl border border-line bg-card p-6 transition hover:border-blue/60 md:p-10 lg:grid-cols-2">
                <div className={idx % 2 ? 'lg:order-2' : ''}>
                  {/* Replace with a real screenshot: <img src="/projects/..." /> */}
                  <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-line bg-bg text-mute"><span className="flex items-center gap-2 text-sm"><ImageIcon size={18} /> Project image placeholder</span></div>
                  <div className="mt-5 flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={p.repo || profile.github} target="_blank" rel="noopener noreferrer" className="btn"><Github size={16} /> GitHub</a>
                    {p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live Demo <ArrowUpRight size={16} /></a>
                      : <span className="btn cursor-not-allowed opacity-50" aria-disabled>Live Demo · coming soon</span>}
                  </div>
                </div>
                <div>
                  <p className="text-sm tracking-widest text-blue">PROJECT {p.no}</p>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{p.title}</h3>
                  {'subtitle' in p && <p className="mt-1 text-mute">{p.subtitle}</p>}
                  <p className="mt-5 text-mute">{p.overview}</p>
                  <h4 className="mt-6 text-sm font-bold uppercase tracking-wider">Problem</h4><p className="mt-1 text-mute">{p.problem}</p>
                  <h4 className="mt-5 text-sm font-bold uppercase tracking-wider">Solution</h4><p className="mt-1 text-mute">{p.solution}</p>
                  <h4 className="mt-5 text-sm font-bold uppercase tracking-wider">Main features</h4>
                  <ul className="mt-2 grid gap-x-4 gap-y-1 text-sm text-mute sm:grid-cols-2">{p.features.map(f => <li key={f} className="before:mr-2 before:text-violet before:content-['▹']">{f}</li>)}</ul>
                </div>
              </article></Reveal>))}
          </div>
        </div></section>

        <section id="certifications" className="py-28"><div className="container-x">
          <Heading no="05 / CERTIFICATIONS">Always learning.</Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certs.map((c, i) => <Reveal key={c.title} delay={i * 0.06}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-blue">
                <Award className="mb-5 text-blue" size={26} /><h3 className="font-bold">{c.title}</h3>
                <p className="mt-2 text-sm text-mute">{c.issuer}</p><p className="text-sm text-mute">{c.date}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-blue">Verify <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </a></Reveal>)}
          </div>
        </div></section>

        <section id="contact" className="py-28"><div className="container-x">
          <Heading no="06 / CONTACT">Have an idea? Let&rsquo;s build something meaningful.</Heading>
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <Reveal className="space-y-4 text-mute">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-blue"><Mail size={18} /> {profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-blue"><Phone size={18} /> {profile.phone}</a>
              {socials.map(({ l, h, i: I }) => <a key={l} href={h} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue"><I size={18} /> {l}</a>)}
            </Reveal>
            <Reveal delay={0.1}><Contact /></Reveal>
          </div>
        </div></section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-mute">© {new Date().getFullYear()} Poojari Himasri</footer>
      {top && <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} href="#top" aria-label="Back to top" className="fixed bottom-6 right-6 z-40 rounded-full border border-line bg-card p-3 hover:border-blue"><ArrowUp size={18} /></motion.a>}
    </motion.div>
  )
}
