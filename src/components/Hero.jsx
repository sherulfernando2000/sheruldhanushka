import { useEffect, useRef, useState } from "react";
import { HERO } from "../constants"
import Typed from 'typed.js';
import carlImg from "../assets/carl.jpeg"
import MacDoc from "./handmade/MacDoc.jsx"
import DarkVeil from './DarkVeil';

const Hero = () => {
  const el = useRef(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["BACKEND DEVELOPER", "FRONTEND DEVELOPER", "SOFTWARE ENGINEER"],
      typeSpeed: 100,
      backSpeed: 50,
      loop: true
    })

    return () => {
      typed.destroy();
    };
  }, []);


  return (
    <section className="relative flex min-h-screen flex-wrap items-center overflow-hidden w-full bg-gray-50 dark:bg-transparent transition-colors duration-300">

      {/* Hero section Background - Only visible in Dark Mode */}
      <div className="absolute inset-0 z-0 hidden dark:block">
        <DarkVeil
          speed={2}
          hueShift={27}
          isInverted={false} // Change this to true if you want Light Mode 
        />
      </div>

      <div className="absolute inset-0 z-0 block dark:hidden">
        <DarkVeil
          speed={2}
          hueShift={227}
          isInverted={true} // Change this to true if you want Light Mode 
        />
      </div>

      {/* Hero section content */}
      <div className="flex flex-col items-center justify-center z-10 w-full pt-20">

        {/* Greeting Pill */}
        <p className="p-2 text-2xl md:text-3xl lg:text-4xl tracking-tighter 
                      border border-gray-300 bg-gray-100/50 text-gray-800
                      dark:border-white dark:bg-white/15 dark:text-white
                      px-4 rounded-full transition-colors duration-300">
          {HERO.greet}
        </p>

        {/* Name */}
        <h2 className="my-8 p-1 text-3xl font-bold md:text-5xl lg:text-6xl text-gray-900 dark:text-white transition-colors duration-300">
          {HERO.name}
        </h2>

        {/* Typed Text */}
        <h3 className="text-2xl md:text-4xl lg:text-5xl text-gray-800 dark:text-white transition-colors duration-300">
          I'm a <span ref={el} className="text-sky-600 dark:text-sky-500"> </span>
        </h3>

        {/* Description */}
        <p className="mb-8 pt-7 px-16 text-md md:text-xl lg:text-2xl text-center text-gray-700 dark:text-gray-200 transition-colors duration-300">
          {HERO.description}
        </p>

        <MacDoc />
      </div>

    </section>



  )
}

export default Hero
