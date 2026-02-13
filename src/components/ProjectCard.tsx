import React from "react";
import githubIcon from "../assets/github.PNG"

interface ProjectCardProps {
    title: string;
    description: string;
    link: string;
    tech: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, link, tech }) => {
    return (
        <div className="project-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={link} target="_blank" rel="noopener noreferrer">
                <img src={githubIcon} alt="GitHub Link" className="github-icon" />
            </a>
            {/* Opens the project link in a new tab(using target)and noopener and noreferrer are used to prevent new page from accessing our page and sending referrer information */}
            
            <div className="tech-list">
                {tech.map((techItem, index) => (
                    <span key={index}>{techItem}</span>
                ))}
            </div>
        </div>
    )
}

export default ProjectCard;