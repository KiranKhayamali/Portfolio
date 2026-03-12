import ProjectCard from "./ProjectCard"

//type is great for unions, intersections and simpe objects
type Tech = "React" | "Node" |  "MongoDB" | "API" | "Express" | "Django"| "FastAPI" | "Tailwind CSS" | "CSS" | "Bootstrap" | "SQLite" | "TensorFlow" | "PostgreSQL" | "Typescript" | "Socket.IO" | "Axios" | "Cheerio"
interface Project { //interface is better for component props and extensible objects
  id: number
  title: string
  description: string
  link: string
  tech: Tech[]
} 

const projects: Project[] = [
  {
    id: 0,
    title: "Live Election Result Tracker", 
    description: "A vibe-coded project for tracking and visualizing election results in real time.",
    link: "https://live-election-result.netlify.app/",
    tech: ["React", "Node", "Express", "MongoDB", "Typescript", "Socket.IO", "Axios", "Cheerio"]
  },
  {
    id: 1,
    
    title: "AgroFarm - Agricultural E-commerce Platform",
    description: "A web application for managing agricultural products and services",
    link: "https://github.com/KiranKhayamali/agroFarm/",
    tech: ["FastAPI", "CSS", "Bootstrap", "PostgreSQL"]
  },
  {
    id: 2,
    title: "Blog Platform",
    description: "Full MERN stack blog",
    link: "https://github.com/KiranKhayamali/60DaysLearningLSPP",
    tech: ["React", "Node","Express", "MongoDB"]
  },
  {
    id: 3,
    title: "MediQ - Medical Queue Management System",
    description: "Full MERN stack application for managing patient queues in hospitals",
    link: "https://github.com/KiranKhayamali/ACIT-Hackathon",
    tech: ["React", "Node", "Express", "MongoDB"]
  },
  {
    id: 4,
    title: "Note-Taking Web App",
    description: "A web application for taking and organizing notes similar to google keep",
    link: "https://notes-xi-rose.vercel.app/",
    tech: ["React", "Tailwind CSS"]
  },
  {
    id: 5,
    title: "Recipe Finder",
    description: "Search recipes using API",
    link: "https://recipe-finder-plum-three.vercel.app/",
    tech: ["React", "API"]
  },
  {
    id: 6,
    title: "Calculator",
    description: "A web application for performing basic mathematical calculations",
    link: "https://calculator-three-lilac.vercel.app/",
    tech: ["React", "CSS"] 
  },
  {
    id: 7,
    title: "BMI Calculator",
    description: "A web application for calculating BMI",
    link: "https://github.com/KiranKhayamali/BMI-Calculator",
    tech: ["Django", "CSS", "Bootstrap"] 
  },
  {
    id: 8,
    title: "Optimal Group Classifier",
    description: "A web application for classifying groups optimally using k-means clustering algorithm",
    link: "https://github.com/KiranKhayamali/Hackathon",
    tech: ["React", "CSS", "Django"] 
  },
  {
    id: 9,
    title: "Shruti2Bhasa - Nepali Audio to Text Transcription",
    description: "A web application for transcribing Nepali audio to text",
    link: "https://github.com/KiranKhayamali/Shruti2Bhasa",
    tech:  ["CSS", "TensorFlow"] 
  },
  {
    id: 10,
    title: "Futsala - Futsal Court Booking System",
    description: "A web application for booking futsal courts",
    link: "https://github.com/Asymptoads/Futsal",
    tech:  ["React", "Node", "Express", "MongoDB"] 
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