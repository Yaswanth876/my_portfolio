import {
  ArrowDownRight,
  Github,
  Linkedin,
  Code2,
  MessageCircle,
} from 'lucide-react'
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
            Building useful software with <span>intelligence</span> at its core.
          </h1>
          <p className="section-copy text-base">
            I’m Yaswanth, a Computer Science student specialising in AI &amp;
            ML. I turn curious ideas into practical, thoughtful software
            experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => go('projects')}>
              Explore selected work <ArrowDownRight size={16} />
            </button>
            <a
              className="btn-secondary"
              href="/Yaswanth Resume.pdf"
              download="Yaswanth_Resume.pdf"
            >
              Download résumé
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
          <strong className="mono text-xs">01 / INTRODUCTION</strong>
          <p>
            Interested in the intersection of reliable engineering,
            human-centred problem solving, and AI-powered systems.
          </p>
          <div className="stat-grid mt-7">
            <div className="stat">
              <b>09+</b>
              <span>projects</span>
            </div>
            <div className="stat">
              <b>04</b>
              <span>certifications</span>
            </div>
            <div className="stat">
              <b>03</b>
              <span>hackathons</span>
            </div>
            <div className="stat">
              <b>01</b>
              <span>internship</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
