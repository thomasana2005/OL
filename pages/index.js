import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const Home = (props) => {
  return (
    <>
      <div className="home-container1">
        <Head>
          <title>Junior Slippery Tapir</title>
          <meta property="og:title" content="Junior Slippery Tapir" />
          <link
            rel="canonical"
            href="https://junior-slippery-tapir-4gxbbf.teleporthq.app/"
          />
          <meta
            property="og:url"
            content="https://junior-slippery-tapir-4gxbbf.teleporthq.app/"
          />
        </Head>
        <Navigation></Navigation>
        <section className="hero-section">
          <div className="hero-video-wrapper">
            <img
              alt="Salón moderno de lujo con sofás de cuero y diseño interior elegante"
              src="https://images.pexels.com/photos/7148846/pexels-photo-7148846.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
              className="home-thq-hero-bg-image-elm"
            />
            <video
              src="https://videos.pexels.com/video-files/6474181/6474181-hd_1080_1920_25fps.mp4"
              loop="true"
              muted="true"
              autoPlay="true"
              playsInline="true"
              className="hero-bg-video"
            ></video>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-container">
            <div className="hero-content-block">
              <h1 className="hero-title home-hero-title">
                Ofici de la Llar: Reformas y Mantenimiento
              </h1>
              <p className="home-hero-subtitle hero-subtitle">
                Albañilería, fontanería y electricidad en Garraf y Penedès.
                Transformamos tu hogar con profesionalidad y confianza.
              </p>
              <div className="hero-cta-group">
                <a href="#contacto">
                  <div className="btn-xl btn-accent btn">
                    <span>Presupuesto sin compromiso</span>
                  </div>
                </a>
                <div className="hero-trust-badge">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                    <path d="m9 11l3 3L22 4"></path>
                  </svg>
                  <span>Más de 15 años de experiencia</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="servicios" className="services-section">
          <div className="services-container">
            <div className="services-header">
              <h2 className="section-title">
                Nuestros Servicios Especializados
              </h2>
              <p className="section-subtitle">
                Soluciones integrales para cada rincón de tu casa.
              </p>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1m2 0V5a2 2 0 0 1 2-2h3v2.25M4 21l1-1.5M20 21l-1-1.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="service-name">Reformas de Baños</h3>
                <p className="section-content">
                  Especialistas en cambios de bañera por plato de ducha,
                  saneamientos y fontanería moderna.
                </p>
                <a href="#contacto">
                  <div className="btn-sm btn-primary btn">
                    <span>Pedir presupuesto</span>
                  </div>
                </a>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 3v12h-5c-.023-3.681.184-7.406 5-12m0 12v6h-1v-3M8 4v17M5 4v3a3 3 0 1 0 6 0V4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="service-name">Cocinas</h3>
                <p className="section-content">
                  Renovación funcional y estética. Optimizamos tu espacio con
                  los mejores materiales de albañilería.
                </p>
                <a href="#contacto">
                  <div className="btn-sm btn-primary btn">
                    <span>Pedir presupuesto</span>
                  </div>
                </a>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="service-name">Reparaciones</h3>
                <p className="section-content">
                  Atención rápida para averías de fontanería, electricidad y
                  mantenimiento general del hogar.
                </p>
                <a href="#contacto">
                  <div className="btn-sm btn-primary btn">
                    <span>Pedir presupuesto</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="coverage-section">
          <div className="coverage-container">
            <div className="coverage-content">
              <h2 className="section-title">Cobertura en Garraf y Penedès</h2>
              <p className="section-content">
                Estamos cerca de ti para ofrecerte la mejor respuesta. Nuestro
                equipo técnico se desplaza diariamente por toda la zona para
                garantizar un servicio ágil.
              </p>
              <ul className="coverage-list">
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Vilanova i la Geltrú</span>
                </li>
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Sitges</span>
                </li>
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Cubelles</span>
                </li>
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Vilafranca del Penedès</span>
                </li>
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Castelldefels</span>
                </li>
                <li className="coverage-item">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span>Barcelona</span>
                </li>
              </ul>
              <div className="coverage-note">
                <p>
                  <span className="home-text22">Radio de 50km:</span>
                  <span>
                    {' '}
                    Atendemos proyectos en todas las localidades circundantes.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </p>
              </div>
            </div>
            <div className="coverage-visual">
              <div className="map-placeholder">
                <img
                  alt="Zona de servicio Garraf y Penedès"
                  src="https://images.pexels.com/photos/35493886/pexels-photo-35493886.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                  className="coverage-img"
                />
                <div className="map-overlay">
                  <div className="map-marker">
                    <svg
                      fill="currentColor"
                      width="40"
                      xmlns="http://www.w3.org/2000/svg"
                      height="40"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="testimonios" className="testimonials-section">
          <div className="testimonials-container">
            <div className="testimonials-header">
              <h2 className="section-title">Lo que dicen nuestros clientes</h2>
              <p className="section-subtitle">
                Confianza basada en resultados reales y seriedad.
              </p>
            </div>
            <div className="testimonials-rail">
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                </div>
                <p className="section-content">
                  &quot;Excelente trabajo en la reforma de mi baño. Muy
                  profesionales, puntuales y sobre todo muy limpios al trabajar.
                  Totalmente recomendados.&quot;
                </p>
                <div className="testimonial-author">
                  <strong>Marc R.</strong>
                  <span>Vilanova i la Geltrú</span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                </div>
                <p className="section-content">
                  &quot;Reformaron nuestra cocina y el resultado es impecable.
                  Cumplieron con los plazos y el presupuesto sin sorpresas.
                  Grandes profesionales.&quot;
                </p>
                <div className="testimonial-author">
                  <strong>Elena M.</strong>
                  <span>Sitges</span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                  <svg
                    fill="var(--color-accent)"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                  </svg>
                </div>
                <p className="section-content">
                  &quot;Seriedad y limpieza absoluta. Vinieron por una avería
                  urgente de fontanería y lo solucionaron rápido. Muy
                  recomendables para reparaciones.&quot;
                </p>
                <div className="testimonial-author">
                  <strong>Jordi S.</strong>
                  <span>Vilafranca</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="process-section">
          <div className="process-container">
            <div className="process-header">
              <h2 className="section-title">Tu proyecto en 3 pasos</h2>
              <p className="section-subtitle">
                Gestión transparente desde el primer contacto hasta la entrega
                final.
              </p>
            </div>
            <div className="process-steps">
              <div className="step-item">
                <div className="step-number">
                  <span>01</span>
                </div>
                <div className="step-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <h3 className="step-title">Contacto</h3>
                <p className="section-content">
                  Solicita tu presupuesto a través del formulario o por
                  teléfono.
                </p>
              </div>
              <div className="step-divider"></div>
              <div className="step-item">
                <div className="step-number">
                  <span>02</span>
                </div>
                <div className="step-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" x2="8" y1="13" y2="13"></line>
                    <line x1="16" x2="8" y1="17" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </div>
                <h3 className="step-title">Presupuesto</h3>
                <p className="section-content">
                  Visitamos tu domicilio para valorar la obra y enviarte una
                  oferta cerrada.
                </p>
              </div>
              <div className="step-divider"></div>
              <div className="step-item">
                <div className="step-number">
                  <span>03</span>
                </div>
                <div className="step-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                  </svg>
                </div>
                <h3 className="step-title">Ejecución</h3>
                <p className="section-content">
                  Realizamos el trabajo con la máxima limpieza y en los tiempos
                  acordados.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="contacto" className="contact-section">
          <div className="contact-container">
            <div className="contact-card">
              <div className="contact-header">
                <h2 className="section-title">Presupuesto sin compromiso</h2>
                <p className="section-content">
                  Cuéntanos qué necesitas y te responderemos en menos de 48
                  horas.
                </p>
              </div>
              <form
                action="https://formspree.io/f/xyknrozd"
                method="POST"
                data-form-id="9dc0e4c0-af9a-4f47-bd39-6ff1ce22a78e"
                className="contact-form"
              >
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required="true"
                      placeholder="Tu nombre completo"
                      data-form-field-id="nombre"
                      className="home-textinput1"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="telefono">Teléfono</label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required="true"
                      placeholder="600 000 000"
                      data-form-field-id="telefono"
                      className="home-textinput2"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="poblacion">Población</label>
                    <input
                      type="text"
                      id="poblacion"
                      name="poblacion"
                      required="true"
                      placeholder="Ej. Sitges"
                      data-form-field-id="poblacion"
                      className="home-textinput3"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="tipo_obra">Tipo de obra</label>
                    <select
                      id="tipo_obra"
                      name="tipo_obra"
                      required="true"
                      data-form-field-id="tipo_obra"
                      className="home-select"
                    >
                      <option value="true" disabled="true" selected="true">
                        Selecciona una opción
                      </option>
                      <option value="baño">Reforma de Baño</option>
                      <option value="cocina">Reforma de Cocina</option>
                      <option value="reparacion">Reparación / Avería</option>
                      <option value="otros">Otros</option>
                    </select>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="mensaje">Mensaje</label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows="4"
                      required="true"
                      placeholder="Describe brevemente tu proyecto..."
                      data-form-field-id="mensaje"
                    ></textarea>
                  </div>
                </div>
                <button
                  id="thq_button_a9v8"
                  name="button"
                  type="submit"
                  data-form-field-id="thq_button_a9v8"
                  className="btn-accent btn-lg btn-full btn"
                >
                  Enviar Solicitud
                </button>
              </form>
              <div className="contact-footer">
                <p className="section-content">
                  <span>
                    {' '}
                    También puedes escribirnos directamente a
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                  <span className="home-text39">oficillar@gmail.com</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <Footer></Footer>
        <div className="home-container2">
          <div className="home-container3">
            <Script
              html={`<style>
        @keyframes bounce {0%,100% {transform: translateY(0);}
50% {transform: translateY(-20px);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="home-container4">
          <div className="home-container5">
            <Script
              html={`<script defer data-name="ofici-home-js">
(function(){
  // Basic Form Handling UX
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      // Native behavior is preserved, we just add a loading state feedback
      const submitBtn = contactForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.textContent

      submitBtn.disabled = true
      submitBtn.textContent = "Enviando..."

      // The browser will handle the actual POST to Formspree
      // We don't preventDefault() here to allow native submission
    })
  }

  // Scroll Animation for Service Cards
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  document.querySelectorAll(".service-card, .step-item, .testimonial-card").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "all 0.6s ease-out"
    observer.observe(el)
  })

  // Parallax effect for Hero Background
  window.addEventListener("scroll", () => {
    const scroll = window.pageYOffset
    const heroMedia = document.querySelector(".hero-bg-video")
    if (heroMedia) {
      heroMedia.style.transform = \`translateY(\${scroll * 0.3}px)\`
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <a href="https://play.teleporthq.io/signup">
          <div aria-label="Sign up to TeleportHQ" className="home-container6">
            <svg
              width="24"
              height="24"
              viewBox="0 0 19 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="home-icon80"
            >
              <path
                d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
                fill="#B23ADE"
              ></path>
              <path
                d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
                fill="#FF5C5C"
              ></path>
              <path
                d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
                fill="#2874DE"
              ></path>
            </svg>
            <span className="home-text40">Built in TeleportHQ</span>
          </div>
        </a>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            min-height: 100vh;
          }
          .home-thq-hero-bg-image-elm {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .home-text22 {
            font-weight: 700;
          }
          .home-text39 {
            font-weight: 700;
          }
          .home-container2 {
            display: none;
          }
          .home-container3 {
            display: contents;
          }
          .home-container4 {
            display: none;
          }
          .home-container5 {
            display: contents;
          }
          .home-container6 {
            right: 50px;
            border: 1px solid #ffffff5c;
            bottom: 30px;
            display: flex;
            z-index: 22;
            position: fixed;
            box-shadow: 5px 5px 10px 0px rgba(31, 31, 31, 0.4);
            min-height: auto;
            align-items: center;
            padding-top: 8px;
            padding-left: 12px;
            border-radius: 8px;
            padding-right: 12px;
            padding-bottom: 8px;
            backdrop-filter: blur(6px);
            background-color: rgba(41, 41, 41, 0.41);
          }
          .home-icon80 {
            width: 24px;
            margin-right: 4px;
          }
          .home-text40 {
            color: white;
            font-size: 13px;
            font-style: normal;
            font-weight: 500;
            line-height: 24px;
          }
          @media (max-width: 767px) {
            .home-textinput1 {
              width: 256px;
            }
          }
          @media (max-width: 479px) {
            .home-textinput1 {
              width: 205px;
            }
            .home-textinput2 {
              width: 207px;
            }
            .home-textinput3 {
              width: 201px;
            }
            .home-select {
              width: 214px;
            }
          }
        `}
      </style>
    </>
  )
}

export default Home
