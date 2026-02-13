type Project = {
  id: number
  title: string
  description: string
  link: string
  tech: string[]
}

const projects: Project[] = [
  {
    id: 1,
    title: "Blog Platform",
    description: "Full MERN stack blog",
    link: "https://github.com/KiranKhayamali/Calculator",
    tech: ["React", "Node", "MongoDB"]
  },
  {
    id: 2,
    title: "Recipe Finder",
    description: "Search recipes using API",
    link: "https://github.com/KiranKhayamali/Recipe-Finder",
    tech: ["React", "API"]
  }
]


export default function Projects() {
    return (
        <section className="projects">
            <h2>#Projects</h2>

            <div className="project-grid">
                {projects.map((project) => (
                    <div key={project.id} className="project-card">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a> {/* Opens the project link in a new tab(using target)and noopener and noreferrer are used to prevent new page from accessing our page and sending referrer information */}

                        <div className="tech-list">
                            {project.tech.map((techItem, index) => (
                                <span key={index}>{techItem}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}