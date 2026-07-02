'use client'
import React from 'react'
import '../../styles/landing/Services.css'

const content = [
  {
    img: '/landing/box1.png',
    title: 'ავტომობილის შეძენა',
    description: 'შეიძინეთ ავტომობილები და მართეთ შეკვეთები',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12L4.5 6.5C4.73 5.63 5.52 5 6.42 5H17.58C18.48 5 19.27 5.63 19.5 6.5L21 12"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 12H20C20.5523 12 21 12.4477 21 13V17C21 17.5523 20.5523 18 20 18H4C3.44772 18 3 17.5523 3 17V13C3 12.4477 3.44772 12 4 12Z"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7.5" cy="15" r="1" fill="currentColor" />
        <circle cx="16.5" cy="15" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    img: '/landing/box2.png',
    title: 'ტრანსპორტირება',
    description: 'ტვირთის საიმედო და დროული ტრანსპორტირება',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 8H14V16H2V8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14 11H18L21 14V16H14V11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    img: '/landing/box3.png',
    title: 'განბაჟება',
    description: 'სრული დოკუმენტაცია და საბაჟო პროცედურები',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 3H14L19 8V19C19 20.1046 18.1046 21 17 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3Z"
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14 3V8H19" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 13L10.5 15.5L16 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    img: '/landing/box4.png',
    title: 'ნაწილები',
    description: 'ორიგინალი ავტონაწილები საუკეთესო ფასად',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L14.5 4.5L17.5 3.5L18.5 6.5L21.5 7.5L20.5 10.5L23 13L20.5 15.5L21.5 18.5L18.5 19.5L17.5 22.5L14.5 21.5L12 24L9.5 21.5L6.5 22.5L5.5 19.5L2.5 18.5L3.5 15.5L1 13L3.5 10.5L2.5 7.5L5.5 6.5L6.5 3.5L9.5 4.5L12 2Z"
          stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" transform="scale(0.8) translate(3,3)" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
]

function Services() {
  return (
    <div className="services-container">
      <div className="services-heading">
        <h2>სერვისები</h2>
        <span className="heading-underline" />
      </div>

      <div className="service-card">
        {content.map((item, index) => (
          <div className="card" key={index}>
           <div className="card-media">
  <div className="card-media-inner">
    <img src={item.img} alt={item.title} />
  </div>
  <div className="card-badge">{item.icon}</div>
</div>
            <div className="card-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-rule" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Services