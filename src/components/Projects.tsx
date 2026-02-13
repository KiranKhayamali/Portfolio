import ProjectCard from "./ProjectCard"

type Tech = "React" | "Node" | "MongoDB" | "API" //type is great for unions, intersections and simpe objects
interface Project { //interface is better for component props and extensible objects
  id: number
  title: string
  description: string
  link: string
  tech: Tech[]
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
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        link={project.link}
                        tech={project.tech}
                    />
                ))}
            </div>
        </section>
    )
}