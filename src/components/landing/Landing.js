'use client'

import React from 'react'
import '../../styles/landing/Landing.css'
import LandingHero from './LandingHero'
import Links from './Links'
import Services from './Services'

function Landing() {
  return (
    <div className='landing-container'>
        <LandingHero />
        <Links />
        <Services />
       
      
    </div>
  )
}

export default Landing
