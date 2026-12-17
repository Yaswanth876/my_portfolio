import {
  Code2,
  Database,
  BrainCircuit,
  MonitorCog,
  Server,
  Wrench,
} from 'lucide-react'
const groups = [
  ['Build web interfaces', ['HTML', 'CSS', 'JavaScript', 'React'], Code2],
  ['Create desktop tools', ['Python', 'PySide6'], MonitorCog],
  ['Serve APIs', ['Node.js', 'Express', 'Flask'], Server],
  ['Store application data', ['MySQL', 'MongoDB', 'Firebase'], Database],
  ['Analyze and model data', ['NumPy', 'Pandas', 'Scikit-learn'], BrainCircuit],
  ['Review and share code', ['Git', 'GitHub'], Wrench],
]
export default function Skills() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="skills-title"
      id="skills"
      className="section page-container"
    >
      <div className="mb-10">
        <p className="section-label">03 / Capabilities</p>
        <h2 id="skills-title" className="section-title">
          How I use my tools
        </h2>
      </div>
      <div className="skill-grid">
        {groups.map(([title, items, Icon], index) => (
          <article style={{ '--i': index }} key={title} className="skill-card">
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
