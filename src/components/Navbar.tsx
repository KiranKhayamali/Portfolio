import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ThemeContext } from "../context/ThemeContext"

export default function Navbar(){
    // simple theme toggle logic without context
    // const [isDark, setIsDark] = useState<boolean>(() => {
    //         const savedTheme = localStorage.getItem("theme") // localStorage is use to remember the user's theme preference even after they close the browser or refresh the page
    //         return savedTheme === "dark"
    //     })
    
    // useEffect(() => {
    //     if(isDark){
    //         document.body.classList.add("dark")
    //         localStorage.setItem("theme", "dark")
    //     } else {
    //         document.body.classList.remove("dark")
    //         localStorage.setItem("theme", "light")
    //     }
    // }, [isDark])

    // using context for theme toggle
    const context = useContext(ThemeContext);
    if (!context) return null; // or some fallback UI

    const { theme, toggleTheme } = context;

    return (
        <header>
            <nav>

                <div className="logo">Kiran</div>

                <ul className="nav-links">
                    <li><Link to="/">#home</Link></li>
                    <li><Link to="/projects">#projects</Link></li>
                    <li><Link to="/about">#about</Link></li>
                    <li><Link to="/contact">#contact</Link></li>
                </ul>

                {/*using prev=>!prev instead of !isDark to ensure we are always toggling based on the most recent state, which is important in cases where state updates might be batched or when multiple updates happen in quick succession. (safer in async scenarios)*/}
                {/* without using context:
                <button onClick={() => setIsDark(prev => !prev)}> 
                    {isDark ? "Light Mode" : "Dark Mode"}
                </button> */}
                <button onClick={toggleTheme}> 
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>
            </nav>
        </header>
            
    )
}