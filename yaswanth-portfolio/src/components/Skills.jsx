import { motion as Motion } from 'framer-motion'
import {
  Code2,
  Database,
  BrainCircuit,
  MonitorCog,
  Server,
  Wrench,
} from 'lucide-react'
const groups = [
  ['Languages', ['Python', 'C', 'Java', 'JavaScript'], Code2],
  ['Frontend', ['HTML', 'CSS', 'React.js'], MonitorCog],
  ['Backend', ['Node.js', 'Express.js', 'Flask'], Server],
  ['Databases', ['MySQL', 'MongoDB', 'Firebase'], Database],
  ['AI / ML', ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'], BrainCircuit],
  [
    'Tools & Platforms',
    ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
    Wrench,
  ],
]
export default function Skills() {
  return (
    <section id="skills" className="section page-container">
      <div className="mb-10">
        <p className="section-label">03 / Capabilities</p>
        <h2 className="section-title">A focused technical toolkit.</h2>
        <p className="section-copy">
          The languages and tools I use to move from an idea to a reliable
          product.
        </p>
      </div>
      <Motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          shown: { transition: { staggerChildren: 0.06 } },
        }}
        className="skill-grid"
      >
        {groups.map(([title, items, Icon]) => (
          <Motion.article
            variants={{
              hidden: { opacity: 0, y: 12 },
              shown: { opacity: 1, y: 0 },
            }}
            key={title}
            className="skill-card"
          >
            <Icon size={19} className="text-[var(--accent)]" />
            <h3>{title}</h3>
            <div>
              {items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Motion.article>
        ))}
      </Motion.div>
    </section>
  )
}
