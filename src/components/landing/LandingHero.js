'use client'

import React from 'react'
import '../../styles/landing/LandingHero.css'

function LandingHero() {
  return (
    <div className='landing-hero-container'>

        <div className="landing-title">
           <h1>
                  ავტომობილების <br />
          <span className='red-title'>იმპორტი </span>
           მარტივად <br /> და უსაფრთხოდ
            </h1>
           <p className="landing-description">
  ჩვენ გთავაზობთ ავტომობილების <br />იმპორტის სრულ სერვისს.
</p>
        </div>

        <div className="vin-container">
            <input type="text" placeholder='შეიყვანეთ VIN კოდი' />
            <button>ძებნა</button>
        </div>
      
      
    </div>
  )
}

export default LandingHero
