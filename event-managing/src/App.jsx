import { useLayoutEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: "Luxury Weddings", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85", desc: "Premium wedding planning and management." },
  { title: "Corporate Events", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85", desc: "Professional business events and conferences." },
  { title: "Birthday Parties", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85", desc: "Memorable birthday celebrations." },
  { title: "Live Concerts", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85", desc: "Concerts, music festivals and DJ nights." },
  { title: "Award Functions", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85", desc: "Professional stage and award management." },
  { title: "VIP Events", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=85", desc: "Exclusive luxury experiences." },
];

const galleryImages = [
  ["https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85", "Wedding reception with warm lights"],
  ["https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85", "DJ performing at a concert"],
  ["https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85", "Live music event with a crowd"],
  ["https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85", "Elegant table setting for a celebration"],
  ["https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85", "Friends celebrating together"],
  ["https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85", "Formal banquet event space"],
];

const stats = [
  ["500+", "Events Managed"],
  ["50K+", "Guests Served"],
  ["150+", "Clients"],
  ["10+", "Years Experience"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".navbar", { y: -24, autoAlpha: 0, duration: 0.65 })
        .from(".hero-content h1", { y: 42, autoAlpha: 0, duration: 0.85 }, "-=0.25")
        .from(".hero-content p", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.4")
        .from(".hero-buttons > *", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.3");

      gsap.utils.toArray(".section-title").forEach((title) => {
        gsap.from(title, {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: title, start: "top 88%", once: true },
        });
      });

      [".stat-card", ".service-card", ".gallery-grid img", ".testimonial-card", ".contact-box"].forEach((selector) => {
        gsap.from(selector, {
          y: 32,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: selector, start: "top 88%", once: true },
        });
      });

      gsap.to(".hero-bg", {
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.to(".hero-bg", { scale: 1.12, duration: 18, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".ambient-orb-one", { x: 55, y: -35, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".ambient-orb-two", { x: -45, y: 40, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".ambient-orb-three", { x: 30, y: 45, duration: 13, repeat: -1, yoyo: true, ease: "sine.inOut" });

      const interactiveCards = gsap.utils.toArray(".service-card, .gallery-grid img");
      const hoverCleanups = interactiveCards.map((card) => {
        const image = card.matches("img") ? card : card.querySelector("img");
        const onEnter = () => gsap.to(image, { scale: 1.1, duration: 0.55, ease: "power2.out" });
        const onLeave = () => gsap.to(image, { scale: 1, duration: 0.65, ease: "power3.out" });

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);

        return () => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });

      return () => hoverCleanups.forEach((cleanup) => cleanup());
    });

    return () => motion.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <a className="logo" href="#home" onClick={closeMenu}>EventManaging</a>
        <button
          className="hamburger"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
        <ul className={`nav-links ${menuOpen ? "active" : ""}`} id="primary-navigation">
          {[["Home", "home"], ["Services", "services"], ["Gallery", "gallery"], ["Clients", "clients"], ["Contact", "contact"]].map(([label, target]) => (
            <li key={target}><a href={`#${target}`} onClick={closeMenu}>{label}</a></li>
          ))}
        </ul>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-ambient" aria-hidden="true">
            <span className="ambient-orb ambient-orb-one" />
            <span className="ambient-orb ambient-orb-two" />
            <span className="ambient-orb ambient-orb-three" />
          </div>
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1>Crafting<span> Extraordinary </span>Events</h1>
            <p>Weddings • Corporate • Concerts • Birthdays • VIP</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#contact">Book Consultation</a>
              <a className="secondary-btn" href="#services">Explore Events</a>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Our experience">
          {stats.map(([value, label]) => (
            <div className="stat-card" key={label}><h2>{value}</h2><p>{label}</p></div>
          ))}
        </section>

        <section className="services" id="services">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
              <img src={service.image} alt={service.title} loading="lazy" decoding="async" />
                <div className="service-overlay">
                  <h3>{service.title}</h3><p>{service.desc}</p>
                  <a className="service-link" href="#contact" aria-label={`Ask us about ${service.title}`}>Learn More</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery" id="gallery">
          <h2 className="section-title">Featured Events</h2>
          <div className="gallery-grid">
            {galleryImages.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" decoding="async" />)}
          </div>
        </section>

        <section className="testimonials" id="clients">
          <h2 className="section-title">Client Reviews</h2>
          <div className="testimonial-grid">
            <article className="testimonial-card"><p>Amazing experience and flawless execution.</p><h3>— Sarah</h3></article>
            <article className="testimonial-card"><p>Best event team we have worked with.</p><h3>— Microsoft Event Lead</h3></article>
            <article className="testimonial-card"><p>Professional from planning to execution.</p><h3>— David</h3></article>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-box">
            <h2>Let&apos;s Create Something Amazing</h2>
            <p>Contact us for your next unforgettable event.</p>
            <button className="contact-link" type="button">Get Started</button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">EventManaging</a>
            <p>Thoughtful planning. Unforgettable celebrations.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <h2>Explore</h2>
            <a href="#home">Home</a>
            <a href="#services">Our services</a>
            <a href="#gallery">Event gallery</a>
          </nav>
          <div className="footer-cta">
            <h2>Planning an event?</h2>
            <p>Tell us what you have in mind and let&apos;s make it memorable.</p>
            <a href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} EventManaging. All rights reserved.</span>
          <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Photography via Unsplash</a>
          <a className="back-to-top" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
