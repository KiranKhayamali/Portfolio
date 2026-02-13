import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function Navbar(){
    const [isDark, setIsDark] = useState<boolean>(() => {
            const savedTheme = localStorage.getItem("theme") // localStorage is use to remember the user's theme preference even after they close the browser or refresh the page
            return savedTheme === "dark"
        })
    
    useEffect(() => {
        if(isDark){
            document.body.classList.add("dark")
            localStorage.setItem("theme", "dark")
        } else {
            document.body.classList.remove("dark")
            localStorage.setItem("theme", "light")
        }
    }, [isDark])

    return (
        <nav>
            <div className="logo">Kiran</div>

            <ul className="nav-links">
                <li><Link to="/">#home</Link></li>
                <li><Link to="/projects">#projects</Link></li>
                <li>#about</li>
                <li>#contact</li>
            </ul>

            {/*using prev=>!prev instead of !isDark to ensure we are always toggling based on the most recent state, which is important in cases where state updates might be batched or when multiple updates happen in quick succession. (safer in async scenarios)*/}
            <button onClick={() => setIsDark(prev => !prev)}> 
                {isDark ? "Light Mode" : "Dark Mode"}
            </button>
            
        </nav>
    )
}