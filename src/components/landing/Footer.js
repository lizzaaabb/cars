'use client'
import React from 'react'
import '../../styles/landing/Footer.css'

function Footer() {
  const quickLinks = [
    { label: 'მთავარი', href: '#' },
    { label: 'კატალოგი', href: '#' },
    { label: 'სერვისები', href: '#' },
    { label: 'ჩვენ შესახებ', href: '#' },
    { label: 'კონტაქტი', href: '#' },
  ]

  const services = [
    { label: 'ავტომობილის შეძენა', href: '#' },
    { label: 'ტრანსპორტირება', href: '#' },
    { label: 'განბაჟება', href: '#' },
    { label: 'ნაწილები', href: '#' },
  ]

  const socials = [
    {
      key: 'facebook',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 8.5H17V5.5H15C13.067 5.5 11.5 7.067 11.5 9V11.5H9.5V14.5H11.5V21H14.5V14.5H16.5L17 11.5H14.5V9C14.5 8.72386 14.7239 8.5 15 8.5Z"
            stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      key: 'instagram',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      key: 'linkedin',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 10.5V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8" cy="7.3" r="1" fill="currentColor" />
          <path d="M12 17V13.2C12 11.9 12.9 11 14.1 11C15.3 11 16 11.9 16 13.2V17"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ]

  return (
    <footer className="footer-container">
      <div className="footer-top-line" />

      <div className="footer-main">
        <div className="footer-col footer-brand-col">
          <div className="footer-logo">
            Continental <span className="logo-accent">Auto Parts</span>
          </div>
          <p className="footer-tagline">
            ავტომობილების იმპორტი მარტივად და უსაფრთხოდ — ჩვენ ვგზავზობთ ავტომობილების იმპორტის სრულ სერვისს.
          </p>
          <div className="footer-socials">
            {socials.map((s) => (
              <a href={s.href} key={s.key} className="footer-social-icon" aria-label={s.key}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>ნავიგაცია</h4>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>სერვისები</h4>
          <ul>
            {services.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>კონტაქტი</h4>
          <ul className="footer-contact">
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6L12 13L21 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span>info@continentalautoparts.ge</span>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 4H9L11 9L8.5 10.5C9.5 12.7 11.3 14.5 13.5 15.5L15 13L20 15V19C20 20.1046 19.1046 21 18 21C10.268 21 4 14.732 4 7C4 5.89543 4.89543 5 5 4Z"
                  stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              <span>+995 555 00 00 00</span>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21C12 21 19 14.5 19 9.5C19 5.63401 15.866 2.5 12 2.5C8.13401 2.5 5 5.63401 5 9.5C5 14.5 12 21 12 21Z"
                  stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span>თბილისი, საქართველო</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Continental Auto Parts. ყველა უფლება დაცულია.</p>
        <div className="footer-bottom-links">
          <a href="#">შესვლა</a>
          <span className="footer-dot" />
          <a href="#">რეგისტრაცია</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer