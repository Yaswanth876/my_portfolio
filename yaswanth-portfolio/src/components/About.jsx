export default function About() {
  return (
    <section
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
            alt="Portrait of Yaswanth V"
            className="portrait"
          />
        </div>
        <div>
          <p className="section-label">02 / About</p>
          <h2 id="about-title" className="section-title">
            Curious by nature.
            <br />
            Practical by design.
          </h2>
          <p className="section-copy">
            I’m a Computer Science Engineering student specialising in
            Artificial Intelligence and Machine Learning at Thiagarajar College
            of Engineering. I enjoy building intelligent systems and full-stack
            applications that solve real-world problems.
          </p>
          <p className="section-copy mt-4">
            My work combines Python, React, Node.js, data and machine learning
            tools — always with an eye on creating clear, scalable software.
          </p>
          <div className="info-list">
            <div>
              <span className="mono text-xs">EDUCATION</span>
              <b>Thiagarajar College of Engineering</b>
            </div>
            <div>
              <span className="mono text-xs">FOCUS</span>
              <b>
                AI-powered applications · full-stack development · data-driven
                solutions
              </b>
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
