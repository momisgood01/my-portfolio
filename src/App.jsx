import React from 'react'
import FullStackPortfolio from './Component/Footer'
import HeroSection from './Component/HeroSection'
import SkillsSection from './Component/SkillsSection'
import Header from './Component/Header'
import Project from './Component/Project'
import Contact  from './Component/Contact'
import Footer from './Component/Footer'
import Experience from './Component/Experience'

const App = () => {
  return (
    <>
    <Header/>
    <HeroSection />
    <SkillsSection/>
    <Project />
    <Experience />
    <Contact/>
    <Footer />

    </>
  )
}

export default App