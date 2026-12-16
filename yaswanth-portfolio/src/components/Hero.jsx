import { projects } from '../data/projects'
import { certifications, experience } from '../data/background'
import {
  ArrowDownRight,
  Github,
  Linkedin,
  Code2,
  MessageCircle,
} from 'lucide-react'
const stats = [
  [projects.length, 'featured projects'],
  [certifications.length, 'certifications'],
  [experience.filter((e) => e.kind === 'hackathon').length, 'hackathons'],
  [experience.filter((e) => e.kind === 'internship').length, 'internship'],
]
/*
Alternative headlines
1. I build tools that explain AI alerts.
2. I bring AI agents to the desktop.
3. I turn predictions into readable alerts.
*/
export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView()
  return (
    <section aria-labelledby="home-title" id="home" className="page-container">
      <div className="hero-grid">
        <div>
          <div className="section-label flex items-center gap-2">
            <i className="eyebrow-dot" />
            Available for opportunities
          </div>
          <h1 id="home-title" className="hero-title">
            I build tools for
            <br />
            <span>AI decisions.</span>
          </h1>
          <p className="section-copy text-base">
            I&rsquo;m Yaswanth V. My capstone explains intrusion alerts, and my
            desktop app launches AI agents from a command bar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => go('projects')}>
              Explore selected work <ArrowDownRight size={16} />
            </button>
            <a
              className="btn-secondary"
              href="/Yaswanth_Resume.pdf"
              download="Yaswanth_Resume.pdf"
            >
              Download resume
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-5">
            <a
              className="text-link"
              href="https://github.com/yaswanth876"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              className="text-link"
              href="https://linkedin.com/in/yaswanthv876"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              className="text-link"
              href="https://leetcode.com/u/vsyaswanth008/"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={15} /> LeetCode
            </a>
            <a
              className="text-link"
              href="https://www.reddit.com/user/ProfessionalEbb5619/"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} /> Reddit
            </a>
          </div>
        </div>
        <aside className="hero-rail">
          <strong className="mono text-xs">01 / AT A GLANCE</strong>
          <p>
            B.E. Computer Science and Engineering (AI &amp; ML)
            <br />
            Thiagarajar College of Engineering
          </p>
          <div className="stat-grid mt-7">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
