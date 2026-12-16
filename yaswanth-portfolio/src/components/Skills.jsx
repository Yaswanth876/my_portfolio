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
    <section
      aria-labelledby="skills-title"
      id="skills"
      className="section page-container"
    >
      <div className="mb-10">
        <p className="section-label">03 / Capabilities</p>
        <h2 id="skills-title" className="section-title">
          A focused technical toolkit.
        </h2>
        <p className="section-copy">
          The languages and tools I use to move from an idea to a reliable
          product.
        </p>
      </div>
      <div className="skill-grid">
        {groups.map(([title, items, Icon]) => (
          <article key={title} className="skill-card">
            <Icon size={19} className="text-[var(--accent)]" />
            <h3>{title}</h3>
            <div>
              {items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
