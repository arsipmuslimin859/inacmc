"use client";

import { useEffect, useState, useRef } from "react";
import styles from "../page.module.css";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonial", label: "Testimonial" },
];

const marqueeItems = [
  "Wedding Event",
  "Formal Event",
  "Public Speaking",
  "Event Host",
  "Gathering",
  "Entertainment",
];

const stats = [
  { value: "200+", label: "Events Hosted" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

const experiences = [
  {
    label: "Wedding Event",
    meta: "01 - Wedding",
    title: "Wedding Celebration",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Corporate",
    meta: "02 - Corporate",
    title: "Corporate Gathering",
    image:
      "https://images.unsplash.com/photo-1475721027185-39a12947c048?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Seminar",
    meta: "03 - Formal",
    title: "Formal Seminar",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Private Event",
    meta: "04 - Private",
    title: "Private Event",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1000&auto=format&fit=crop",
  },
];

const portfolioItems = [
  {
    label: "Stage Moments",
    caption: "Stage Moments",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Audience",
    caption: "Interaction",
    image:
      "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Behind Scene",
    caption: "Behind The Scene",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Speaking",
    caption: "Formal Speaking",
    image:
      "https://images.unsplash.com/photo-1475721027185-39a12947c048?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Wedding",
    caption: "Wedding Atmosphere",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
  },
];

const signatureItems = [
  {
    icon: "pen",
    title: "Elegant Communication",
    description:
      "Pembawaan formal yang tetap terasa hangat dan natural dalam setiap momen acara.",
  },
  {
    icon: "clock",
    title: "Adaptive Presence",
    description:
      "Mampu menyesuaikan suasana dengan karakter dan kebutuhan setiap acara.",
  },
  {
    icon: "users",
    title: "Audience Interaction",
    description:
      "Membangun energi dan kenyamanan selama acara berlangsung bersama hadirin.",
  },
  {
    icon: "check",
    title: "Professional Flow",
    description:
      "Membantu menjaga jalannya acara tetap tertata dan sesuai dengan yang direncanakan.",
  },
];

const testimonials = [
  {
    initials: "AN",
    name: "Anisa Rahmawati",
    role: "Wedding Client - 2024",
    quote:
      "Pembawaannya tenang dan mampu menciptakan suasana yang nyaman untuk semua tamu yang hadir.",
  },
  {
    initials: "BK",
    name: "Budi Kurniawan",
    role: "Corporate Event - 2024",
    quote:
      "Acara terasa lebih hidup namun tetap profesional dan sesuai dengan konsep yang kami inginkan.",
  },
  {
    initials: "SR",
    name: "Sari Ratnasari",
    role: "Seminar Organizer - 2023",
    quote:
      "Komunikatif dan sangat mudah diajak bekerja sama. Sangat merekomendasikan untuk acara formal maupun informal.",
  },
];

const socials = ["Instagram", "TikTok", "WhatsApp", "Email"];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Icon({ name }: { name: string }) {
  if (name === "pen") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    );
  }

  if (name === "clock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    );
  }

  if (name === "users") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

export function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -80, y: -80 });
  const [ring, setRing] = useState({ x: -80, y: -80 });
  const videoRef = useRef<HTMLIFrameElement>(null);

  const openVideo = () => {
    setIsVideoOpen(true);
    // Fullscreen will be handled by browser allow="fullscreen" and potentially triggered
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
      setShowTop(window.scrollY > 400);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) {
      return;
    }

    let mouseX = -80;
    let mouseY = -80;
    let ringX = -80;
    let ringY = -80;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      setCursor({ x: mouseX, y: mouseY });
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      setRing({ x: ringX, y: ringY });
      frame = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isVideoOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  useEffect(() => {
    if (isVideoOpen && videoRef.current) {
      try {
        videoRef.current.requestFullscreen?.().catch(() => {});
      } catch (e) {
        console.error("Fullscreen failed:", e);
      }
    }
  }, [isVideoOpen]);

  return (
    <main className={styles.page}>
      <div
        className={styles.cursor}
        style={{ left: cursor.x, top: cursor.y }}
        aria-hidden="true"
      />
      <div
        className={styles.cursorRing}
        style={{ left: ring.x, top: ring.y }}
        aria-hidden="true"
      />

      <nav className={cx(styles.nav, isScrolled && styles.navScrolled)}>
        <a href="#home" className={styles.navLogo}>
          Inas Nasrulloh
        </a>
        <ul className={styles.navLinks}>
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a href="#cta" className={styles.navCta}>
          Book Now
        </a>
      </nav>

      <section className={styles.hero} id="home">
        <div className={styles.heroLeft}>
          <p className={styles.heroLabel}>Master of Ceremony</p>
          <h1 className={styles.heroTitle}>
            Creating
            <br />
            <em>Atmosphere</em>
            <br />
            Through Every
            <br />
            Moment
          </h1>
          <p className={styles.heroDesc}>
            Inas Nasrulloh menghadirkan pengalaman acara yang hangat, modern,
            dan berkesan melalui pembawaan yang elegan serta penuh interaksi.
          </p>
          <div className={styles.heroCtas}>
            <a href="#portfolio" className={styles.primaryButton}>
              View Portfolio
            </a>
            <a href="#cta" className={styles.ghostButton}>
              Book Session
            </a>
          </div>
          <div className={styles.heroLine} aria-hidden="true" />
        </div>
        <div className={cx(styles.heroRight, styles.visualPortrait)}>
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={styles.heroImgOverlay} aria-hidden="true" />
          <div className={styles.heroImgNum}>01</div>
          <div className={styles.portraitFigure}>
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop"
              alt="Inas Nasrulloh"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                position: "relative",
                zIndex: 10,
              }}
            />
          </div>
        </div>
      </section>

      <section className={styles.marqueeSection} aria-label="Event services">
        <div className={styles.marqueeTrack}>
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span className={styles.marqueeItem} key={`${item}-${index}`}>
              {item} <span className={styles.marqueeDot}>.</span>
            </span>
          ))}
        </div>
      </section>

      <section
        className={cx(styles.section, styles.aboutSection)}
        id="about"
        data-reveal
      >
        <div className={styles.aboutInner}>
          <div className={cx(styles.aboutVisual, styles.visualStage)}>
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop"
              alt="About Inas"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                position: "relative",
                zIndex: 10,
              }}
            />
          </div>
          <div className={styles.aboutContent}>
            <p className={styles.sectionLabel}>About</p>
            <h2 className={styles.aboutTitle}>
              A Warm <span>Presence</span>
              <br />
              For Every
              <br />
              <span>Occasion</span>
            </h2>
            <p className={styles.aboutBody}>
              Sebagai Master of Ceremony, Inas Nasrulloh percaya bahwa sebuah
              acara bukan hanya tentang susunan rundown, tetapi juga tentang
              menciptakan suasana yang nyaman dan berkesan bagi setiap orang
              yang hadir.
            </p>
            <div className={styles.aboutStats}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className={styles.statNum}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className={cx(styles.section, styles.experienceSection)}
        id="experience"
        data-reveal
      >
        <div className={styles.experienceHead}>
          <div>
            <p className={styles.sectionLabel}>Portfolio</p>
            <h2 className={styles.experienceTitle}>
              Selected
              <br />
              <em>Experiences</em>
            </h2>
          </div>
        </div>
        <div className={styles.bentoGrid}>
          {experiences.map((item, index) => (
            <article
              className={cx(styles.bentoCard, styles[`bentoCard${index + 1}`])}
              key={item.title}
            >
              <div className={styles.cardVisual}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className={styles.bentoOverlay} />
              <div className={styles.bentoInfo}>
                <div className={styles.bentoNum}>{item.meta}</div>
                <h3 className={styles.bentoTitle}>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={cx(styles.section, styles.portfolioSection)}
        id="portfolio"
        data-reveal
      >
        <p className={styles.sectionLabel}>Gallery</p>
        <h2 className={styles.portfolioTitle}>
          Portfolio
          <br />
          <em>Showcase</em>
        </h2>
        <div className={styles.portfolioGrid}>
          {portfolioItems.map((item, index) => (
            <article
              className={cx(styles.portfolioItem, styles[`portfolioItem${index + 1}`])}
              key={item.caption}
            >
              <div className={styles.portfolioVisual}>
                <img
                  src={item.image}
                  alt={item.caption}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className={styles.portfolioCaption}>{item.caption}</div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={cx(styles.section, styles.signatureSection)}
        id="style"
        data-reveal
      >
        <p className={styles.sectionLabel}>Approach</p>
        <h2 className={styles.signatureTitle}>
          The <em>Signature</em>
          <br />
          Style
        </h2>
        <div className={styles.signatureGrid}>
          {signatureItems.map((item) => (
            <article className={styles.signatureCard} key={item.title}>
              <div className={styles.signatureIcon}>
                <Icon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.videoSection}>
        <div
          className={styles.videoBg}
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1000&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />
        <div className={styles.videoPattern} />
        <div className={styles.videoContent}>
          <p className={styles.videoLabel}>Showreel</p>
          <h2 className={styles.videoTitle}>
            Captured
            <br />
            <em>Moments</em>
          </h2>
          <p className={styles.videoDesc}>
            Highlight suasana acara dan interaksi terbaik dalam berbagai
            kesempatan.
          </p>
          <button
            className={styles.playButton}
            type="button"
            aria-label="Play video"
            onClick={openVideo}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        </div>
      </section>

      <section
        className={cx(styles.section, styles.testimonialSection)}
        id="testimonial"
        data-reveal
      >
        <p className={styles.sectionLabel}>Testimonials</p>
        <h2 className={styles.testimonialTitle}>
          What They
          <br />
          <em>Say</em>
        </h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((item) => (
            <article className={styles.testimonialCard} key={item.name}>
              <div className={styles.quoteMark} aria-hidden="true">
                &quot;
              </div>
              <p className={styles.testimonialText}>{item.quote}</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>{item.initials}</div>
                <div>
                  <div className={styles.testimonialName}>{item.name}</div>
                  <div className={styles.testimonialRole}>{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={cx(styles.section, styles.ctaSection)} id="cta" data-reveal>
        <p className={styles.ctaSub}>Let&apos;s Collaborate</p>
        <h2 className={styles.ctaTitle}>
          Let&apos;s Create
          <br />
          <em>Memorable</em>
          <br />
          Moments Together
        </h2>
        <p className={styles.ctaDesc}>
          Diskusikan kebutuhan acara Anda bersama Inas Nasrulloh untuk
          menghadirkan pengalaman yang lebih hangat dan berkesan.
        </p>
        <a href="https://wa.me/628123456789" className={styles.bigCta}>
          <span>Book Consultation</span>
        </a>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <div className={styles.footerLogo}>
              Inas <em>Nasrulloh</em>
            </div>
            <p className={styles.footerStatement}>
              Professional Master of Ceremony for modern events and memorable
              moments.
            </p>
          </div>
          <ul className={styles.socialList}>
            {socials.map((item) => (
              <li key={item}>
                <a href="#cta">{item}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2025 Inas Nasrulloh. All rights reserved.</p>
          <p>
            Crafted with <span>care</span>
          </p>
        </div>
      </footer>

      <button
        className={cx(styles.scrollTop, showTop && styles.scrollTopShow)}
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {isVideoOpen ? (
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-label="Video showreel"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsVideoOpen(false);
            }
          }}
        >
          <button
            className={styles.modalClose}
            type="button"
            onClick={() => setIsVideoOpen(false)}
          >
            Close
          </button>
          <div className={styles.modalVideo}>
            <iframe
              ref={videoRef}
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/OYW8JwD1VWs?si=xph417cqrb1c0tD3&autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              style={{ borderRadius: "12px" }}
            ></iframe>
          </div>
        </div>
      ) : null}
    </main>
  );
}
