'use client'
import React from 'react'
import '../../styles/landing/Links.css'

function Links() {
  const roles = [
    {
      key: 'client',
      title: 'კლიენტი',
      description: 'შეიძინეთ ავტომობილები და მართეთ შეკვეთები',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 12L4.5 6.5C4.73 5.63 5.52 5 6.42 5H17.58C18.48 5 19.27 5.63 19.5 6.5L21 12"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 12H20C20.5523 12 21 12.4477 21 13V17C21 17.5523 20.5523 18 20 18H4C3.44772 18 3 17.5523 3 17V13C3 12.4477 3.44772 12 4 12Z"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 18V20M17 18V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="7.5" cy="15" r="1" fill="currentColor" />
          <circle cx="16.5" cy="15" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      key: 'operator',
      title: 'ოპერატორი',
      description: 'შეკვეთების მართვა და მონაცემების შეყვანა',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 13V11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11V13"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 13.5C4 12.6716 4.67157 12 5.5 12H6.5C7.32843 12 8 12.6716 8 13.5V17.5C8 18.3284 7.32843 19 6.5 19H5.5C4.67157 19 4 18.3284 4 17.5V13.5Z"
            stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 13.5C16 12.6716 16.6716 12 17.5 12H18.5C19.3284 12 20 12.6716 20 13.5V17.5C20 18.3284 19.3284 19 18.5 19H17.5C16.6716 19 16 18.3284 16 17.5V13.5Z"
            stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 19V19.5C18 20.6046 17.1046 21.5 16 21.5H13"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      key: 'manager',
      title: 'მენეჯერი',
      description: 'აკონტროლეთ პროექტი და მართეთ გუნდი',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 20V10M4 20H20M4 20L4 4"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 20V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12.5 20V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17 20V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      key: 'admin',
      title: 'ადმინი',
      description: 'სრული მომსახურებისა და სისტემის კონტროლი',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3L19 6V11C19 15.4183 16.0993 19.2528 12 21C7.90072 19.2528 5 15.4183 5 11V6L12 3Z"
            stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9.5 11.5L11.2 13.2L14.8 9.5"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ]

  return (
    <div className="links-container">
      <div className="box-container">
        {roles.map((role) => (
          <div className="box" key={role.key}>
            <div className="box-icon">{role.icon}</div>
            <div className="box-text">
              <h3>{role.title}</h3>
              <p>{role.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Links