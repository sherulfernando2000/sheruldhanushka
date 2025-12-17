import Bio from "./components/Bio"
import Education from "./components/Education"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Project from "./components/Project"
import Skills from "./components/Skills"
import Services from "./components/Services.jsx"
import Contact from "./components/Contact.jsx"
import Blog from "./components/Blog.jsx"
import Footer from "./components/Footer.jsx"
import ThemeToggle from "./components/handmade/ThemeToggle.jsx"
import { useEffect } from "react"


const App = () => {

  return (
    <div className="relative h-full overflow-y-auto antialiased font-cormorant transition-colors duration-300 bg-gray-50 text-gray-900 dark:bg-black dark:text-white">
      
      {/* 3. Add the Toggle Button */}
      <ThemeToggle />

      {/* 4. SNOWFLAKE FIX: 
          Added 'text-blue-200 dark:text-white' so snow is visible in light mode */}
      <div className="snowflakes text-black dark:text-white" aria-hidden="true">
        <div className="snowflake text-black dark:text-white">❅</div>
        <div className="snowflake text-black dark:text-white">❅</div>
        <div className="snowflake text-black dark:text-white">❆</div>
        <div className="snowflake text-black dark:text-white">❄</div>
        <div className="snowflake text-black dark:text-white">❅</div>
        <div className="snowflake text-black dark:text-white">❆</div>
        <div className="snowflake text-black dark:text-white">❄</div>
        <div className="snowflake text-black dark:text-white">❅</div>
      </div>

      <div className="relative z-20 flex flex-col items-center p-0 space-y-8 container mx-auto">
        {/* Hero Section */}
        <Hero />
      </div>

      <div className="relative z-20 flex flex-col items-center p-2 pl-8 sm:p-8 sm:pl-20 space-y-8 container mx-auto">
        <Navbar />
        <Bio />
        <Services />
        <Project />
        <Education />
        <Skills />
        <Blog />
        <Contact />
      </div>
      <Footer />
    </div>

  )
}

export default App
