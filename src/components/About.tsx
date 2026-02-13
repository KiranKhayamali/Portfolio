import github from '../assets/github.png'

export default function About() {
    return (
        <article className="about">
            <h2>#About Me</h2>
            <img src={github} className="profile" alt="profile" />
            <h4>Hi, I'm Kiran!</h4>
            <p>I'm a self-taught <span>FullStack Developer</span> based in Bhaktapur, Nepal. I can build responsive and user-friendly web applications using modern technologies like <span>MERN</span> stack with <span>JavaScript</span> and <span>TypeScript</span>, <span>Django</span> and <span>FastApi</span> for backend development using <span>Python</span>, and <span>Tailwind CSS</span> for styling.</p>
            <p>My current focus is building clean, accessible UIs, robust APIs, and scalable data flows, with an emphasis on performance, security, testing, and maintainable code.</p>
            <p>My journey in the computer sector began at a local cyber café, where I spent hours playing games. The excitement I felt while gaming sparked a deep curiosity about how computers work and what goes on behind the screen. This curiosity motivated me to pursue a career in computer engineering, starting with my studies at <span>Khwopa Engineering College</span> for a <span>Bachelor's degree in Computer Engineering</span>.</p>
            <p>During this time, I developed a particular interest in understanding how websites function and a desire to create my own. Over the years, I have honed my technical skills through a variety of projects, both personal and group, which allowed me to apply my knowledge in real-world scenarios. My experiences range from building dynamic websites to exploring software development and problem-solving in diverse computing environments.</p>
            <p>I am passionate about technology and constantly strive to stay updated with emerging trends. I am always eager to learn new technologies, tackle challenging problems, and improve my craft. My journey has been fueled by curiosity, perseverance, and a genuine love for creating solutions that make an impact.</p>
            <p>Feel free to explore my projects and reach out if you'd like to connect or collaborate!</p>

            <h3>Skills</h3>
            <ul className="skills">
                <li><h4>Programming Languages</h4>
                    <ul>
                        <li>JavaScript</li>
                        <li>Python</li>
                        <li>C & C++</li>
                        <li>TypeScript</li>
                    </ul>
                </li>
                <li><h4>Backend Skills</h4>
                    <ul>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>Django</li>
                        <li>FastAPI</li>
                    </ul>
                </li>
                <li><h4>Frontend Skills</h4>
                    <ul>
                        <li>HTML & CSS</li>
                        <li>React</li>
                        <li>Tailwind CSS</li>
                    </ul>
                </li>
                <li><h4>Database Skills</h4>
                    <ul>
                        <li>MongoDB</li>
                        <li>PostgreSQL</li>
                        <li>Sqlite</li>
                    </ul>
                </li>
                <li><h4>Other Skills</h4>
                    <ul>
                        <li>Git & GitHub</li>
                        <li>RESTful APIs</li>
                        <li>Agile Methodologies</li>
                        <li>Unit Testing</li>
                        <li>Docker</li>
                    </ul>
                </li>
            </ul>
        </article>
    )
}