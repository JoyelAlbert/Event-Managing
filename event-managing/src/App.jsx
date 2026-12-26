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
  { image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85", alt: "Wedding reception with warm lights", title: "A night to remember", category: "Weddings" },
  { image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85", alt: "DJ performing at a concert", title: "After-dark energy", category: "Live" },
  { image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85", alt: "Live music event with a crowd", title: "All together, in tune", category: "Live" },
  { image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85", alt: "Elegant table setting for a celebration", title: "The little details", category: "Celebrations" },
  { image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85", alt: "Friends celebrating together", title: "Made for your people", category: "Celebrations" },
  { image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85", alt: "Formal banquet event space", title: "Room for big ideas", category: "Corporate" },
];

const stats = [
  [500, "+", "Events Managed"],
  [50, "K+", "Guests Served"],
  [150, "+", "Clients"],
  [10, "+", "Years Experience"],
];

const galleryFilters = ["All", "Weddings", "Live", "Celebrations", "Corporate"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("All");

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".navbar", { y: -24, autoAlpha: 0, duration: 0.65 })
        .from(".hero-eyebrow", { y: 18, autoAlpha: 0, duration: 0.45 }, "-=0.35")
        .from(".hero-content h1", { y: 42, autoAlpha: 0, duration: 0.85 }, "-=0.25")
        .from(".hero-content p", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.4")
        .from(".hero-buttons > *", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.3");

      gsap.to(".ticker-track", { xPercent: -50, duration: 24, repeat: -1, ease: "none" });

      gsap.utils.toArray(".section-title").forEach((title) => {
        gsap.from(title, {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: title, start: "top 88%", once: true },
        });
      });

      [".stat-card", ".service-card", ".testimonial-card", ".contact-box"].forEach((selector) => {
        gsap.from(selector, {
          y: 32,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: selector, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray(".stat-value").forEach((element) => {
        const counter = { value: 0 };
        const target = Number(element.dataset.target);
        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          snap: { value: 1 },
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value).toLocaleString()}${element.dataset.suffix}`;
          },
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

      gsap.utils.toArray(".parallax-photo").forEach((photo, index) => {
        gsap.fromTo(photo, { yPercent: index % 2 === 0 ? -12 : 12 }, {
          yPercent: index % 2 === 0 ? 12 : -12,
          ease: "none",
          scrollTrigger: {
            trigger: ".parallax-moments",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      const interactiveCards = gsap.utils.toArray(".service-card, .gallery-item");
      const hoverCleanups = interactiveCards.map((card) => {
        const image = card.querySelector("img");
        const onEnter = () => {
          gsap.to(image, { scale: 1.08, duration: 0.65, ease: "power3.out" });
          gsap.to(card, { y: -5, duration: 0.35, ease: "power2.out" });
        };
        const onLeave = () => {
          gsap.to(image, { scale: 1, duration: 0.7, ease: "power3.out" });
          gsap.to(card, { y: 0, duration: 0.45, ease: "power2.out" });
        };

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

  useLayoutEffect(() => {
    if (galleryFilter === "All") return undefined;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".gallery-item", { y: 20, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
      });
    });
    return () => motion.revert();
  }, [galleryFilter]);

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
            <p className="hero-eyebrow"><span className="eyebrow-line" /> Events, made personal</p>
            <h1>Big moments.<br /><span>Beautifully</span> remembered.</h1>
            <p>Weddings • Corporate • Concerts • Birthdays • VIP</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#contact">Book Consultation</a>
              <a className="secondary-btn" href="#services">Explore Events</a>
            </div>
          </div>
        </section>

        <section className="parallax-moments" aria-label="A glimpse of the moments we create">
          <div className="parallax-shade" />
          <img className="parallax-photo parallax-photo-one" src={galleryImages[0].image} alt="" aria-hidden="true" />
          <img className="parallax-photo parallax-photo-two" src={galleryImages[1].image} alt="" aria-hidden="true" />
          <img className="parallax-photo parallax-photo-three" src={galleryImages[4].image} alt="" aria-hidden="true" />
          <div className="parallax-copy">
            <span>From the first detail to the last dance</span>
            <h2>Some moments<br /><em>stay with you.</em></h2>
          </div>
        </section>

        <div className="event-ticker" aria-label="Weddings, live events, celebrations and corporate gatherings">
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="ticker-set" key={copy}>
                {["Weddings", "Live events", "Good company", "Big celebrations", "Little details"].map((item) => (
                  <span key={`${copy}-${item}`}>{item}<i>✳</i></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="stats" aria-label="Our experience">
          {stats.map(([value, suffix, label]) => (
            <div className="stat-card" key={label}><h2 className="stat-value" data-target={value} data-suffix={suffix}>0{suffix}</h2><p>{label}</p></div>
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
          <div className="gallery-toolbar" role="group" aria-label="Filter featured events">
            {galleryFilters.map((filter) => (
              <button
                className={`gallery-filter ${galleryFilter === filter ? "is-active" : ""}`}
                type="button"
                key={filter}
                aria-pressed={galleryFilter === filter}
                onClick={() => setGalleryFilter(filter)}
              >{filter}</button>
            ))}
          </div>
          <div className="gallery-grid" aria-live="polite">
            {galleryImages.filter(({ category }) => galleryFilter === "All" || category === galleryFilter).map(({ image, alt, title, category }, index) => (
              <a className="gallery-item" href="#contact" key={image} aria-label={`Ask us about ${category.toLowerCase()} events: ${title}`}>
                <img src={image} alt={alt} loading="lazy" decoding="async" />
                <span className="gallery-caption"><small>{category} · {String(index + 1).padStart(2, "0")}</small><strong>{title}</strong><i aria-hidden="true">↗</i></span>
              </a>
            ))}
          </div>
        </section>

        <section className="testimonials" id="clients">
          <div className="review-heading">
            <span className="review-eyebrow">Kind words</span>
            <h2 className="section-title">Client Reviews</h2>
            <p>A few words from the people behind the moments.</p>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-card">
              <div className="review-card-top"><span>01 / 03</span><span className="review-quote-icon" aria-hidden="true">“</span></div>
              <blockquote>Amazing experience and flawless execution.</blockquote>
              <div className="review-author"><span className="review-avatar" aria-hidden="true">S</span><h3>Sarah</h3></div>
            </article>
            <article className="testimonial-card">
              <div className="review-card-top"><span>02 / 03</span><span className="review-quote-icon" aria-hidden="true">“</span></div>
              <blockquote>Best event team we have worked with.</blockquote>
              <div className="review-author"><span className="review-avatar" aria-hidden="true">M</span><h3>Martin</h3></div>
            </article>
            <article className="testimonial-card">
              <div className="review-card-top"><span>03 / 03</span><span className="review-quote-icon" aria-hidden="true">“</span></div>
              <blockquote>Professional from planning to execution.</blockquote>
              <div className="review-author"><span className="review-avatar" aria-hidden="true">D</span><h3>David</h3></div>
            </article>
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
