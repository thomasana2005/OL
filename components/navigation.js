import React from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  return (
    <>
      <div className="navigation-container1">
        <nav id="main-navigation" className="navigation-container">
          <div className="navigation-wrapper">
            <Link href="/">
              <a>
                <div className="navigation-logo-link">
                  <div className="navigation-logo-content">
                    <div className="navigation-logo-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        </g>
                      </svg>
                    </div>
                    <span className="navigation-thq-section-title-elm1">
                      OFICI LLAR
                    </span>
                  </div>
                </div>
              </a>
            </Link>
            <div className="navigation-desktop-menu">
              <a href="#">
                <div className="navigation-thq-navigation-link-elm1 navigation-link">
                  <span>Inicio</span>
                </div>
              </a>
              <a href="#servicios">
                <div className="navigation-thq-navigation-link-elm2 navigation-link">
                  <span>Servicios</span>
                </div>
              </a>
              <a href="#testimonios">
                <div className="navigation-thq-navigation-link-elm3 navigation-link">
                  <span>Testimonios</span>
                </div>
              </a>
              <a href="#contacto">
                <div className="navigation-thq-btn-elm1 btn-sm btn-accent navigation-cta btn">
                  <span>Presupuesto Gratis</span>
                </div>
              </a>
            </div>
            <button
              id="menu-open-btn"
              aria-label="Abrir menú"
              aria-expanded="false"
              className="navigation-mobile-toggle"
            >
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
        </nav>
        <div id="mobile-menu-overlay" className="navigation-mobile-overlay">
          <div className="navigation-overlay-header">
            <Link href="/">
              <a>
                <div className="navigation-logo-link">
                  <div className="navigation-logo-content">
                    <div className="navigation-logo-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        </g>
                      </svg>
                    </div>
                    <span className="section-title navigation-brand-name">
                      Ofici de la Llar
                    </span>
                  </div>
                </div>
              </a>
            </Link>
            <button
              id="menu-close-btn"
              aria-label="Cerrar menú"
              className="navigation-mobile-toggle"
            >
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" rx="2" width="18" height="18"></rect>
                  <path d="M3 9h18M9 16l3-3l3 3"></path>
                </g>
              </svg>
            </button>
          </div>
          <div className="navigation-overlay-content">
            <div className="navigation-overlay-links">
              <a href="#">
                <div className="navigation-thq-navigation-overlay-link-elm1 navigation-overlay-link">
                  <span className="navigation-link-text">Inicio</span>
                </div>
              </a>
              <a href="#servicios">
                <div className="navigation-thq-navigation-overlay-link-elm2 navigation-overlay-link">
                  <span className="navigation-link-text">Servicios</span>
                </div>
              </a>
              <a href="#testimonios">
                <div className="navigation-thq-navigation-overlay-link-elm3 navigation-overlay-link">
                  <span className="navigation-link-text">Testimonios</span>
                </div>
              </a>
              <Link href="/">
                <a>
                  <div className="navigation-overlay-link">
                    <span className="navigation-link-text">Cobertura</span>
                  </div>
                </a>
              </Link>
            </div>
            <div className="navigation-overlay-footer">
              <Link href="/">
                <a>
                  <div className="btn-accent btn-lg navigation-cta-full btn">
                    <span>Solicitar Presupuesto</span>
                  </div>
                </a>
              </Link>
            </div>
          </div>
        </div>
        <div className="navigation-container2">
          <div className="navigation-container3">
            <Script
              html={`<script defer data-name="navigation-logic">
(function(){
  const openBtn = document.getElementById("menu-open-btn")
  const closeBtn = document.getElementById("menu-close-btn")
  const overlay = document.getElementById("mobile-menu-overlay")
  const body = document.body

  const toggleMenu = (isOpen) => {
    if (isOpen) {
      overlay.classList.add("is-active")
      openBtn.setAttribute("aria-expanded", "true")
      body.style.overflow = "hidden"
    } else {
      overlay.classList.remove("is-active")
      openBtn.setAttribute("aria-expanded", "false")
      body.style.overflow = ""
    }
  }

  openBtn.addEventListener("click", () => toggleMenu(true))
  closeBtn.addEventListener("click", () => toggleMenu(false))

  const overlayLinks = overlay.querySelectorAll(".navigation-overlay-link")
  overlayLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false))
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767 && overlay.classList.contains("is-active")) {
      toggleMenu(false)
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-thq-section-title-elm1 {
            color: var(--color-primary);
            font-size: var(--font-size-xl);
            font-family: var(--font-family-heading);
            font-weight: var(--font-weight-heading);
            letter-spacing: 0.1em;
            text-transform: uppercase;
          }
          .navigation-thq-navigation-link-elm1 {
            text-decoration: none;
          }
          .navigation-thq-navigation-link-elm2 {
            text-decoration: none;
          }
          .navigation-thq-navigation-link-elm3 {
            text-decoration: none;
          }
          .navigation-thq-btn-elm1 {
            text-decoration: none;
          }
          .navigation-thq-navigation-overlay-link-elm1 {
            text-decoration: none;
          }
          .navigation-thq-navigation-overlay-link-elm2 {
            text-decoration: none;
          }
          .navigation-thq-navigation-overlay-link-elm3 {
            text-decoration: none;
          }
          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Navigation
