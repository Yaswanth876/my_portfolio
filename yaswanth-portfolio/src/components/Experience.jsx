import { motion as Motion } from 'framer-motion'
const items = [
  [
    '36-Hour PromptWar Hackathon',
    'Build with AI, Build for Clean Madurai',
    'GDG Madurai × YI Madurai · Sethu Institute of Technology',
    'February 27, 2026',
    [
      'Participated in a 36-hour AI hackathon organised by Google Developer Groups Madurai.',
      'Contributed to continuous ideation and AI-driven solution development.',
      'Built a solution focused on environmental sustainability for a cleaner, smarter Madurai.',
    ],
  ],
  [
    'SIH Internal Hackathon 2025',
    'Smart India Hackathon — Internal Round',
    'Thiagarajar College of Engineering · TCE, Madurai',
    'September 16, 2025',
    [
      "Competed in TCE's internal selection round for Smart India Hackathon 2025.",
      'Presented an AI-driven solution to a panel of faculty evaluators.',
      'Demonstrated teamwork and innovation across a full hackathon day.',
    ],
  ],
  [
    'Software Development Intern',
    'Full-time Internship',
    'Tarcin Robotic LLP · KK Nagar, Madurai',
    'June 25 – July 25, 2025',
    [
      'Developed and tested backend modules for real-time robotics software systems.',
      'Debugged and optimized application performance across multiple project sprints.',
      'Collaborated using Git-based workflows and participated in code reviews.',
      'Certificate ID: INT/SD/211398 — issued by S. Mohamed Arsath.',
    ],
  ],
  [
    'iTech Hackfest 2025',
    'National Level Hackathon – Regional Round',
    'TCE × PSG iTech × SAP India · Thiagarajar College of Engineering, Madurai',
    'April 7, 2025',
    [
      'Participated in the SAP-sponsored iTech Hackfest national-level regional hackathon.',
      'Built a rapid-prototype solution within a competitive time-boxed environment.',
      'Collaborated with a team to design and present a working demo to judges.',
    ],
  ],
]
export default function Experience() {
  return (
    <section id="experience" className="section page-container">
      <div className="mb-12">
        <p className="section-label">05 / Journey</p>
        <h2 className="section-title">Learning in the real world.</h2>
        <p className="section-copy">
          Experience shaped by a software development internship and competitive
          hackathons.
        </p>
      </div>
      <div className="timeline">
        {items.map(([title, subtitle, org, date, points], i) => (
          <Motion.article
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="timeline-item"
            key={title}
          >
            <span className="section-label">{date}</span>
            <h3>{title}</h3>
            <p className="mb-1 font-medium text-[var(--ink)]">{subtitle}</p>
            <p className="mono text-xs mb-3">{org}</p>
            <ul className="m-0 list-disc pl-4">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Motion.article>
        ))}
      </div>
    </section>
  )
}
