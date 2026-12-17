export default function About() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="about-title"
      id="about"
      className="section page-container"
    >
      <div className="about-grid">
        <div className="surface p-2">
          <img
            src="/profile.webp"
            width="1024"
            height="1092"
            loading="lazy"
            decoding="async"
            alt="Portrait of Yaswanth V"
            className="portrait"
          />
        </div>
        <div>
          <p className="section-label">02 / About</p>
          <h2 id="about-title" className="section-title">
            About me
          </h2>
          <p className="section-copy">
            I study computer science at Thiagarajar College of Engineering,
            where I specialize in AI and machine learning. I build Python tools
            and React applications, from an AI agent launcher to a campus event
            platform. I want to work on software that helps people understand
            and use model predictions.
          </p>
          <div className="info-list">
            <div>
              <span className="mono text-xs">EDUCATION</span>
              <b>Thiagarajar College of Engineering</b>
            </div>
            <div>
              <span className="mono text-xs">FOCUS</span>
              <b>Explainable AI and web applications</b>
            </div>
            <div>
              <span className="mono text-xs">DIRECTION</span>
              <b>Software developer &amp; AI engineer</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
