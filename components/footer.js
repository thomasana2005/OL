import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Footer = (props) => {
  return (
    <>
      <div className="footer-container1">
        <footer className="footer-section">
          <div className="footer-container">
            <div className="footer-grid">
              <div className="footer-brand-col footer-column">
                <h2 className="footer-brand-title">Ofici de la Llar</h2>
                <p className="footer-description">
                  Especialistas en reformas integrales y mantenimiento
                  profesional en las zonas de Garraf y Penedès. Transformamos
                  espacios con seriedad, limpieza y resultados impecables.
                </p>
                <div className="footer-socials">
                  <a href="#">
                    <div aria-label="Facebook" className="footer-social-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a href="#">
                    <div aria-label="Instagram" className="footer-social-link">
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
                          <rect
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                            width="20"
                            height="20"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                        </g>
                      </svg>
                    </div>
                  </a>
                  <a href="#">
                    <div aria-label="LinkedIn" className="footer-social-link">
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
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z"></path>
                          <circle r="2" cx="4" cy="4"></circle>
                        </g>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
              <div className="footer-column">
                <h3 className="footer-heading">Nuestros Servicios</h3>
                <ul className="footer-links">
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Reformas de Baños</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Renovación de Cocinas</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Albañilería y Fontanería</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Electricidad y Averías</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Mantenimiento General</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer-column">
                <h3 className="footer-heading">Contacto y Cobertura</h3>
                <ul className="footer-contact-list">
                  <li className="footer-contact-item">
                    <div className="footer-icon-wrapper">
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
                          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                          <circle r="3" cx="12" cy="10"></circle>
                        </g>
                      </svg>
                    </div>
                    <span className="footer-contact-text">
                      Vilanova, Sitges, Castelldefels y radio de 50km
                    </span>
                  </li>
                  <li className="footer-contact-item">
                    <a href="tel:+34000000000">
                      <div className="footer-thq-footer-contact-link-elm1 footer-contact-link"></div>
                    </a>
                  </li>
                  <li className="footer-contact-item">
                    <div className="footer-icon-wrapper">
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
                          <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                          <rect
                            x="2"
                            y="4"
                            rx="2"
                            width="20"
                            height="16"
                          ></rect>
                        </g>
                      </svg>
                    </div>
                    <a href="mailto:oficillar@gmail.com?subject=">
                      <div className="footer-contact-link">
                        <span>oficillar@gmail.com</span>
                      </div>
                    </a>
                  </li>
                </ul>
                <div className="footer-cta-wrapper">
                  <a href="#contacto">
                    <div className="footer-thq-btn-elm btn-sm btn-accent btn">
                      <span>Presupuesto Gratis</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="footer-legal">
                <span className="footer-copyright">
                  2026 Ofici de la Llar. Todos los derechos reservados.
                </span>
                <div className="footer-legal-links">
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Aviso Legal</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Privacidad</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Cookies</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
        <div className="footer-container2">
          <div className="footer-container3">
            <Script
              html={`<script defer data-name="footer-interactions">
(function(){
  const footerLinks = document.querySelectorAll(".footer-link, .footer-legal-link")

  footerLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
    })
  })

  const socialIcons = document.querySelectorAll(".footer-social-link")
  socialIcons.forEach((icon) => {
    icon.addEventListener("click", (e) => {
      const ripple = document.createElement("span")
      ripple.classList.add("ripple-effect")
      icon.appendChild(ripple)
      setTimeout(() => ripple.remove(), 600)
    })
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .footer-container1 {
            display: contents;
          }
          .footer-thq-footer-contact-link-elm1 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .footer-thq-btn-elm {
            text-decoration: none;
          }
          .footer-container2 {
            display: none;
          }
          .footer-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Footer
