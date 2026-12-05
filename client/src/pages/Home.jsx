import React from 'react'
import Hero from '../components/homepage/Hero'
import HeroDetails from '../components/homepage/HeroDetails'
import FeaturedOn from '../components/homepage/FeaturedOn'
import { Curriculum } from '../components/homepage/Curriculum'
import { Courses } from '../components/homepage/Courses'
import { Instructor } from '../components/homepage/Instructor'

const Home = () => {
  return (
    <div>
      <Hero/>
      <HeroDetails/>
      <FeaturedOn/>
      <Courses/>
      <Curriculum/>
      <Instructor/>
    </div>
  )
}

export default Home
