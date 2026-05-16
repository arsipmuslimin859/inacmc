<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Inas Nasrulloh — Master of Ceremony</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  :root {
    --primary: #111111;
    --secondary: #F3F4F6;
    --accent: #7C3AED;
    --bg: #FFFFFF;
    --surface: #FAFAFA;
    --text: #1F2937;
    --border: #E5E7EB;
    --radius: 16px;
    --font-head: 'Cormorant Garamond', serif;
    --font-body: 'Inter', sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    cursor: none;
  }

  /* Custom Cursor */
  .cursor {
    width: 10px; height: 10px;
    background: var(--primary);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.15s ease, width 0.3s ease, height 0.3s ease, background 0.3s ease;
  }
  .cursor-ring {
    width: 36px; height: 36px;
    border: 1px solid var(--primary);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none; z-index: 9998;
    transform: translate(-50%, -50%);
    transition: all 0.35s cubic-bezier(0.23, 1, 0.32, 1);
    opacity: 0.6;
  }
  body:has(a:hover) .cursor, body:has(button:hover) .cursor { width: 6px; height: 6px; background: var(--accent); }
  body:has(a:hover) .cursor-ring, body:has(button:hover) .cursor-ring { width: 52px; height: 52px; border-color: var(--accent); opacity: 0.4; }

  /* Grain Texture */
  body::before {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
    opacity: 0.025;
    pointer-events: none; z-index: 100;
  }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 50;
    padding: 28px 60px;
    display: flex; align-items: center; justify-content: space-between;
    mix-blend-mode: normal;
    transition: all 0.4s ease;
  }
  nav.scrolled {
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    padding: 18px 60px;
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: var(--font-head);
    font-size: 1.1rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    color: var(--primary);
    text-decoration: none;
  }
  .nav-links {
    display: flex; gap: 40px; list-style: none;
  }
  .nav-links a {
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--primary);
    text-decoration: none;
    opacity: 0.6;
    transition: opacity 0.2s;
  }
  .nav-links a:hover { opacity: 1; }
  .nav-cta {
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--primary);
    text-decoration: none;
    border: 1px solid var(--primary);
    padding: 10px 24px;
    border-radius: 999px;
    transition: all 0.3s ease;
  }
  .nav-cta:hover { background: var(--primary); color: white; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
  }
  .hero-left {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 120px 60px 80px 60px;
    position: relative;
    z-index: 2;
  }
  .hero-label {
    font-size: 0.68rem;
    font-weight: 400;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 32px;
    opacity: 0;
    animation: fadeUp 0.8s ease 0.2s forwards;
  }
  .hero-label::before {
    content: '';
    display: inline-block;
    width: 32px; height: 1px;
    background: var(--accent);
    margin-right: 12px;
    vertical-align: middle;
  }
  .hero-h1 {
    font-family: var(--font-head);
    font-size: clamp(3.5rem, 6vw, 7.5rem);
    font-weight: 300;
    line-height: 1.05;
    color: var(--primary);
    letter-spacing: -0.01em;
    margin-bottom: 36px;
    opacity: 0;
    animation: fadeUp 0.9s ease 0.35s forwards;
  }
  .hero-h1 em {
    font-style: italic;
    color: var(--primary);
    opacity: 0.5;
  }
  .hero-desc {
    font-size: 0.92rem;
    line-height: 1.8;
    color: var(--text);
    opacity: 0;
    max-width: 380px;
    margin-bottom: 52px;
    animation: fadeUp 1s ease 0.5s forwards;
  }
  .hero-desc-inner { opacity: 0.65; }
  .hero-ctas {
    display: flex; gap: 16px; align-items: center;
    opacity: 0;
    animation: fadeUp 1s ease 0.65s forwards;
  }
  .btn-primary {
    background: var(--primary); color: white;
    padding: 14px 36px;
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border: none; border-radius: 999px;
    cursor: none; text-decoration: none;
    transition: all 0.3s ease;
    display: inline-block;
  }
  .btn-primary:hover { background: var(--accent); }
  .btn-ghost {
    color: var(--primary);
    padding: 14px 36px;
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border: 1px solid var(--border);
    border-radius: 999px;
    cursor: none; text-decoration: none;
    transition: all 0.3s ease;
    display: inline-block;
  }
  .btn-ghost:hover { border-color: var(--primary); }
  .hero-line {
    position: absolute; left: 60px; bottom: 80px;
    width: 1px; height: 80px;
    background: linear-gradient(to bottom, var(--border), transparent);
    opacity: 0;
    animation: fadeIn 1s ease 1.2s forwards;
  }

  /* Hero Right - Image */
  .hero-right {
    position: relative;
    overflow: hidden;
    opacity: 0;
    animation: fadeIn 1.2s ease 0.3s forwards;
  }
  .hero-img-wrap {
    position: absolute; inset: 0;
    overflow: hidden;
  }
  .hero-img {
    width: 100%; height: 100%;
    object-fit: cover;
    transform: scale(1.08);
    animation: imgReveal 1.4s cubic-bezier(0.23, 1, 0.32, 1) 0.4s forwards;
  }
  .hero-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to right, rgba(255,255,255,0.15) 0%, transparent 50%);
  }
  .hero-img-num {
    position: absolute; bottom: 40px; right: 40px;
    font-family: var(--font-head);
    font-size: 7rem;
    font-weight: 300;
    color: white;
    opacity: 0.12;
    line-height: 1;
    pointer-events: none;
    user-select: none;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes imgReveal {
    from { transform: scale(1.08); }
    to { transform: scale(1); }
  }

  /* MARQUEE */
  .marquee-section {
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 22px 0;
    overflow: hidden;
    background: var(--primary);
  }
  .marquee-track {
    display: flex;
    gap: 0;
    white-space: nowrap;
    animation: marqueeScroll 22s linear infinite;
  }
  .marquee-item {
    font-family: var(--font-head);
    font-size: 1.1rem;
    font-weight: 300;
    font-style: italic;
    letter-spacing: 0.04em;
    color: rgba(255,255,255,0.8);
    padding: 0 48px;
    flex-shrink: 0;
  }
  .marquee-dot {
    color: var(--accent);
    font-style: normal;
  }
  @keyframes marqueeScroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  /* SECTIONS SHARED */
  .section {
    padding: 120px 60px;
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .section.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .section-label {
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 24px;
    display: flex; align-items: center; gap: 12px;
  }
  .section-label::before {
    content: '';
    width: 28px; height: 1px;
    background: var(--accent);
  }

  /* ABOUT */
  .about-section {
    background: var(--surface);
    padding: 0;
    overflow: hidden;
  }
  .about-inner {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    min-height: 680px;
  }
  .about-img-wrap {
    position: relative;
    overflow: hidden;
  }
  .about-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: grayscale(20%);
    transition: filter 0.6s ease;
  }
  .about-img-wrap:hover .about-img { filter: grayscale(0%); }
  .about-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 80px 80px 80px 72px;
  }
  .about-h2 {
    font-family: var(--font-head);
    font-size: clamp(2.4rem, 3.5vw, 4rem);
    font-weight: 300;
    line-height: 1.15;
    color: var(--primary);
    margin-bottom: 32px;
    letter-spacing: -0.01em;
  }
  .about-h2 span { font-style: italic; }
  .about-body {
    font-size: 0.93rem;
    line-height: 1.85;
    color: var(--text);
    opacity: 0.72;
    max-width: 400px;
    margin-bottom: 48px;
  }
  .about-stat {
    display: flex; gap: 52px;
  }
  .stat-item {}
  .stat-num {
    font-family: var(--font-head);
    font-size: 2.8rem;
    font-weight: 300;
    color: var(--primary);
    line-height: 1;
  }
  .stat-label {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text);
    opacity: 0.5;
    margin-top: 6px;
  }

  /* EXPERIENCE GRID */
  .experience-section { background: var(--bg); }
  .exp-head {
    display: flex; align-items: flex-end; justify-content: space-between;
    margin-bottom: 52px;
  }
  .exp-h2 {
    font-family: var(--font-head);
    font-size: clamp(2.2rem, 4vw, 4.5rem);
    font-weight: 300;
    color: var(--primary);
    letter-spacing: -0.01em;
  }
  .exp-h2 em { font-style: italic; opacity: 0.4; }
  .bento-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 320px 260px;
    gap: 12px;
  }
  .bento-card {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--secondary);
    cursor: none;
  }
  .bento-card:nth-child(1) { grid-column: 1 / 3; }
  .bento-card:nth-child(3) { grid-row: 2; }
  .bento-card:nth-child(4) { grid-column: 2 / 4; grid-row: 2; }
  .bento-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: grayscale(100%);
    transform: scale(1.05);
    transition: filter 0.6s ease, transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .bento-card:hover .bento-img { filter: grayscale(0%); transform: scale(1); }
  .bento-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
    transition: opacity 0.4s;
  }
  .bento-info {
    position: absolute; bottom: 28px; left: 28px; right: 28px;
    color: white;
  }
  .bento-num {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.6;
    margin-bottom: 8px;
  }
  .bento-title {
    font-family: var(--font-head);
    font-size: 1.6rem;
    font-weight: 300;
    letter-spacing: 0.01em;
  }

  /* PORTFOLIO */
  .portfolio-section { background: var(--primary); }
  .portfolio-section .section-label { color: rgba(255,255,255,0.4); }
  .portfolio-section .section-label::before { background: rgba(255,255,255,0.3); }
  .portfolio-h2 {
    font-family: var(--font-head);
    font-size: clamp(2rem, 4vw, 4.5rem);
    font-weight: 300;
    color: white;
    margin-bottom: 60px;
    letter-spacing: -0.01em;
  }
  .portfolio-h2 em { font-style: italic; opacity: 0.4; }
  .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    grid-auto-rows: 200px;
    gap: 8px;
  }
  .portfolio-item {
    position: relative; overflow: hidden;
    border-radius: 12px;
    cursor: none;
  }
  .portfolio-item:nth-child(1) { grid-column: 1/7; grid-row: 1/3; }
  .portfolio-item:nth-child(2) { grid-column: 7/10; grid-row: 1/2; }
  .portfolio-item:nth-child(3) { grid-column: 10/13; grid-row: 1/2; }
  .portfolio-item:nth-child(4) { grid-column: 7/10; grid-row: 2/3; }
  .portfolio-item:nth-child(5) { grid-column: 10/13; grid-row: 2/3; }
  .portfolio-img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .portfolio-item:hover .portfolio-img { transform: scale(1.06); }
  .portfolio-cap {
    position: absolute; bottom: 16px; left: 16px;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.65);
    background: rgba(0,0,0,0.4);
    padding: 4px 10px;
    border-radius: 4px;
    backdrop-filter: blur(4px);
    opacity: 0;
    transform: translateY(6px);
    transition: all 0.3s ease;
  }
  .portfolio-item:hover .portfolio-cap { opacity: 1; transform: translateY(0); }

  /* SIGNATURE STYLE */
  .signature-section { background: var(--surface); }
  .signature-h2 {
    font-family: var(--font-head);
    font-size: clamp(2rem, 3.5vw, 4rem);
    font-weight: 300;
    color: var(--primary);
    margin-bottom: 60px;
    letter-spacing: -0.01em;
    max-width: 500px;
  }
  .signature-h2 em { font-style: italic; }
  .sig-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .sig-card {
    background: var(--bg);
    padding: 48px 36px;
    position: relative;
    overflow: hidden;
    transition: all 0.35s ease;
  }
  .sig-card::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 3px; background: var(--accent);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .sig-card:hover::after { transform: scaleX(1); }
  .sig-card:hover { background: var(--surface); }
  .sig-icon {
    width: 40px; height: 40px;
    border: 1px solid var(--border);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 32px;
    color: var(--text);
  }
  .sig-icon svg { width: 18px; height: 18px; stroke: var(--accent); stroke-width: 1.5; fill: none; }
  .sig-title {
    font-family: var(--font-head);
    font-size: 1.4rem;
    font-weight: 400;
    color: var(--primary);
    margin-bottom: 16px;
  }
  .sig-desc {
    font-size: 0.85rem;
    line-height: 1.75;
    color: var(--text);
    opacity: 0.6;
  }

  /* VIDEO */
  .video-section {
    background: var(--primary);
    padding: 0;
    position: relative;
    height: 70vh;
    overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .video-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #111 100%);
  }
  .video-pattern {
    position: absolute; inset: 0;
    background-image: 
      linear-gradient(rgba(124,58,237,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .video-content {
    position: relative; z-index: 2;
    text-align: center;
  }
  .video-label {
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
    margin-bottom: 24px;
    display: flex; align-items: center; justify-content: center; gap: 12px;
  }
  .video-label::before, .video-label::after {
    content: '';
    width: 28px; height: 1px;
    background: rgba(255,255,255,0.2);
  }
  .video-h2 {
    font-family: var(--font-head);
    font-size: clamp(3rem, 6vw, 6.5rem);
    font-weight: 300;
    color: white;
    letter-spacing: -0.02em;
    margin-bottom: 24px;
    line-height: 1;
  }
  .video-h2 em { font-style: italic; color: rgba(255,255,255,0.3); }
  .video-desc {
    font-size: 0.88rem;
    color: rgba(255,255,255,0.45);
    margin-bottom: 52px;
  }
  .play-btn {
    width: 80px; height: 80px;
    border: 1px solid rgba(255,255,255,0.25);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    cursor: none; margin: 0 auto;
    transition: all 0.3s ease;
    position: relative;
  }
  .play-btn::before {
    content: '';
    position: absolute; inset: -8px;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 50%;
    animation: pulse 2.5s ease infinite;
  }
  .play-btn:hover { border-color: var(--accent); background: rgba(124,58,237,0.15); }
  .play-btn svg { width: 22px; height: 22px; fill: white; margin-left: 4px; }
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 0; }
  }

  /* VIDEO MODAL */
  .modal {
    display: none;
    position: fixed; inset: 0; z-index: 500;
    background: rgba(0,0,0,0.92);
    align-items: center; justify-content: center;
    backdrop-filter: blur(8px);
  }
  .modal.open { display: flex; }
  .modal-close {
    position: absolute; top: 32px; right: 40px;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.5);
    cursor: none;
    transition: color 0.2s;
  }
  .modal-close:hover { color: white; }
  .modal-video {
    width: 80vw; max-width: 900px;
    aspect-ratio: 16/9;
    background: #000;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.3);
    font-family: var(--font-head);
    font-size: 1.2rem;
    font-style: italic;
  }

  /* TESTIMONIAL */
  .testimonial-section { background: var(--bg); }
  .testi-h2 {
    font-family: var(--font-head);
    font-size: clamp(2rem, 3.5vw, 4rem);
    font-weight: 300;
    color: var(--primary);
    margin-bottom: 60px;
    letter-spacing: -0.01em;
  }
  .testi-h2 em { font-style: italic; }
  .testi-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 24px;
  }
  .testi-card {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 48px 40px 40px;
    position: relative;
    background: var(--bg);
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .testi-card:hover { border-color: var(--accent); box-shadow: 0 8px 40px rgba(124,58,237,0.08); }
  .testi-quote-mark {
    font-family: var(--font-head);
    font-size: 6rem;
    line-height: 1;
    color: var(--accent);
    opacity: 0.15;
    position: absolute; top: 16px; left: 32px;
    font-weight: 300;
    pointer-events: none;
    user-select: none;
  }
  .testi-text {
    font-family: var(--font-head);
    font-size: 1.2rem;
    font-weight: 300;
    font-style: italic;
    line-height: 1.7;
    color: var(--primary);
    margin-bottom: 32px;
    position: relative; z-index: 1;
  }
  .testi-author {
    display: flex; align-items: center; gap: 14px;
  }
  .testi-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: var(--secondary);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--text);
    flex-shrink: 0;
  }
  .testi-name {
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--primary);
    letter-spacing: 0.04em;
  }
  .testi-role {
    font-size: 0.7rem;
    color: var(--text);
    opacity: 0.45;
    margin-top: 2px;
    letter-spacing: 0.06em;
  }

  /* CTA SECTION */
  .cta-section {
    background: var(--surface);
    text-align: center;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .cta-sub {
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 28px;
    display: flex; align-items: center; justify-content: center; gap: 12px;
  }
  .cta-sub::before, .cta-sub::after {
    content: ''; width: 28px; height: 1px; background: var(--accent);
  }
  .cta-h2 {
    font-family: var(--font-head);
    font-size: clamp(2.5rem, 5vw, 6rem);
    font-weight: 300;
    color: var(--primary);
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin-bottom: 24px;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
  }
  .cta-h2 em { font-style: italic; opacity: 0.4; }
  .cta-desc {
    font-size: 0.9rem;
    line-height: 1.8;
    color: var(--text);
    opacity: 0.6;
    max-width: 460px;
    margin: 0 auto 52px;
  }
  .btn-cta-big {
    display: inline-block;
    background: var(--primary); color: white;
    padding: 18px 56px;
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    border-radius: 999px;
    text-decoration: none;
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    cursor: none;
    position: relative;
    overflow: hidden;
  }
  .btn-cta-big::after {
    content: '';
    position: absolute; inset: 0;
    background: var(--accent);
    transform: translateX(-100%);
    transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 0;
  }
  .btn-cta-big:hover::after { transform: translateX(0); }
  .btn-cta-big span { position: relative; z-index: 1; }

  /* FOOTER */
  footer {
    background: var(--primary);
    padding: 72px 60px 48px;
  }
  .footer-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    padding-bottom: 52px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    margin-bottom: 36px;
  }
  .footer-logo {
    font-family: var(--font-head);
    font-size: 1.8rem;
    font-weight: 300;
    color: white;
    letter-spacing: 0.02em;
    margin-bottom: 16px;
  }
  .footer-logo em { font-style: italic; opacity: 0.4; }
  .footer-stmt {
    font-size: 0.83rem;
    line-height: 1.75;
    color: rgba(255,255,255,0.4);
    max-width: 320px;
  }
  .footer-social {
    display: flex; flex-direction: column; align-items: flex-end; justify-content: flex-end;
    gap: 0;
  }
  .social-list { list-style: none; display: flex; flex-direction: column; align-items: flex-end; gap: 16px; }
  .social-list a {
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
    text-decoration: none;
    transition: color 0.2s;
    display: flex; align-items: center; gap: 10px;
  }
  .social-list a:hover { color: white; }
  .social-list a::after {
    content: '→';
    opacity: 0;
    transform: translateX(-4px);
    transition: all 0.2s;
  }
  .social-list a:hover::after { opacity: 1; transform: translateX(0); }
  .footer-bottom {
    display: flex; justify-content: space-between; align-items: center;
  }
  .footer-copy {
    font-size: 0.68rem;
    color: rgba(255,255,255,0.25);
    letter-spacing: 0.06em;
  }
  .footer-craft {
    font-size: 0.68rem;
    color: rgba(255,255,255,0.2);
    letter-spacing: 0.06em;
  }
  .footer-craft span { color: var(--accent); }

  /* SCROLL TO TOP */
  .scroll-top {
    position: fixed; bottom: 40px; right: 40px; z-index: 40;
    width: 48px; height: 48px;
    border: 1px solid var(--border);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: white; cursor: none;
    opacity: 0; transform: translateY(12px);
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  }
  .scroll-top.show { opacity: 1; transform: translateY(0); }
  .scroll-top:hover { background: var(--primary); border-color: var(--primary); }
  .scroll-top:hover svg { stroke: white; }
  .scroll-top svg { width: 16px; height: 16px; stroke: var(--primary); stroke-width: 1.5; fill: none; }

  /* Image placeholder styling using gradient backgrounds */
  .img-placeholder {
    width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head);
    font-style: italic;
    font-size: 0.85rem;
    letter-spacing: 0.04em;
  }
  .hero-right .img-placeholder { background: linear-gradient(160deg, #1a1a1a 0%, #2d2d2d 40%, #1a1018 100%); color: rgba(255,255,255,0.15); }
  .about-img-wrap .img-placeholder { background: linear-gradient(135deg, #e8e4df 0%, #d4cfc9 100%); color: rgba(0,0,0,0.15); }
  .bento-card .img-placeholder { background: linear-gradient(145deg, #1c1c1c 0%, #2a2a2a 100%); color: rgba(255,255,255,0.1); }
  .bento-card:nth-child(2) .img-placeholder { background: linear-gradient(145deg, #1a1020 0%, #231640 100%); }
  .bento-card:nth-child(3) .img-placeholder { background: linear-gradient(145deg, #0e1a14 0%, #162412 100%); }
  .bento-card:nth-child(4) .img-placeholder { background: linear-gradient(145deg, #1a0e10 0%, #2a1218 100%); }
  .portfolio-item .img-placeholder { background: linear-gradient(145deg, #1a1a2a 0%, #0d0d1a 100%); color: rgba(255,255,255,0.08); }
  .portfolio-item:nth-child(2) .img-placeholder { background: linear-gradient(145deg, #1a1412 0%, #2a1e1a 100%); }
  .portfolio-item:nth-child(3) .img-placeholder { background: linear-gradient(145deg, #0e1a16 0%, #121e1a 100%); }
  .portfolio-item:nth-child(4) .img-placeholder { background: linear-gradient(145deg, #180e1a 0%, #220e26 100%); }
  .portfolio-item:nth-child(5) .img-placeholder { background: linear-gradient(145deg, #1a1a14 0%, #22221a 100%); }

  @media (max-width: 900px) {
    nav { padding: 24px 28px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; grid-template-rows: auto 55vh; }
    .hero-left { padding: 100px 28px 60px; }
    .about-inner { grid-template-columns: 1fr; grid-template-rows: 50vh auto; }
    .about-content { padding: 52px 28px; }
    .bento-grid { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 240px); }
    .bento-card:nth-child(1) { grid-column: 1/3; }
    .bento-card:nth-child(4) { grid-column: 1/3; }
    .portfolio-grid { grid-template-columns: 1fr 1fr; grid-auto-rows: 200px; }
    .portfolio-item:nth-child(1) { grid-column: 1/3; grid-row: 1/2; }
    .portfolio-item:nth-child(n) { grid-column: auto; grid-row: auto; }
    .sig-grid { grid-template-columns: 1fr 1fr; }
    .testi-grid { grid-template-columns: 1fr; }
    .footer-inner { grid-template-columns: 1fr; }
    .footer-social { align-items: flex-start; }
    .social-list { align-items: flex-start; }
    .section { padding: 80px 28px; }
    .about-section { padding: 0; }
    .portfolio-section { padding: 80px 28px; }
  }
</style>
</head>
<body>

<!-- Custom Cursor -->
<div class="cursor" id="cursor"></div>
<div class="cursor-ring" id="cursorRing"></div>

<!-- NAV -->
<nav id="nav">
  <a href="#" class="nav-logo">Inas Nasrulloh</a>
  <ul class="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#portfolio">Portfolio</a></li>
    <li><a href="#testimonial">Testimonial</a></li>
  </ul>
  <a href="#cta" class="nav-cta">Book Now</a>
</nav>

<!-- HERO -->
<section class="hero" id="home">
  <div class="hero-left">
    <p class="hero-label">Master of Ceremony</p>
    <h1 class="hero-h1">Creating<br><em>Atmosphere</em><br>Through Every<br>Moment</h1>
    <p class="hero-desc">
      <span class="hero-desc-inner">Inas Nasrulloh menghadirkan pengalaman acara yang hangat, modern, dan berkesan melalui pembawaan yang elegan serta penuh interaksi.</span>
    </p>
    <div class="hero-ctas">
      <a href="#portfolio" class="btn-primary">View Portfolio</a>
      <a href="#cta" class="btn-ghost">Book Session</a>
    </div>
    <div class="hero-line"></div>
  </div>
  <div class="hero-right">
    <div class="hero-img-wrap">
      <div class="img-placeholder">Portrait</div>
    </div>
    <div class="hero-img-overlay"></div>
    <div class="hero-img-num">01</div>
  </div>
</section>

<!-- MARQUEE -->
<div class="marquee-section">
  <div class="marquee-track" id="marqueeTrack">
    <span class="marquee-item">Wedding Event <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Formal Event <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Public Speaking <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Event Host <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Gathering <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Entertainment <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Wedding Event <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Formal Event <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Public Speaking <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Event Host <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Gathering <span class="marquee-dot">·</span></span>
    <span class="marquee-item">Entertainment <span class="marquee-dot">·</span></span>
  </div>
</div>

<!-- ABOUT -->
<section class="about-section section" id="about">
  <div class="about-inner">
    <div class="about-img-wrap">
      <div class="img-placeholder">Portrait Image</div>
    </div>
    <div class="about-content">
      <p class="section-label">About</p>
      <h2 class="about-h2">A Warm <span>Presence</span><br>For Every<br><span>Occasion</span></h2>
      <p class="about-body">Sebagai Master of Ceremony, Inas Nasrulloh percaya bahwa sebuah acara bukan hanya tentang susunan rundown, tetapi juga tentang menciptakan suasana yang nyaman dan berkesan bagi setiap orang yang hadir.</p>
      <div class="about-stat">
        <div class="stat-item">
          <div class="stat-num">200+</div>
          <div class="stat-label">Events Hosted</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">5+</div>
          <div class="stat-label">Years Experience</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">98%</div>
          <div class="stat-label">Client Satisfaction</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- EXPERIENCE GRID -->
<section class="experience-section section" id="experience">
  <div class="exp-head">
    <div>
      <p class="section-label">Portfolio</p>
      <h2 class="exp-h2">Selected<br><em>Experiences</em></h2>
    </div>
  </div>
  <div class="bento-grid">
    <div class="bento-card">
      <div class="img-placeholder">Wedding Event</div>
      <div class="bento-overlay"></div>
      <div class="bento-info">
        <div class="bento-num">01 — Wedding</div>
        <div class="bento-title">Wedding Celebration</div>
      </div>
    </div>
    <div class="bento-card">
      <div class="img-placeholder">Corporate</div>
      <div class="bento-overlay"></div>
      <div class="bento-info">
        <div class="bento-num">02 — Corporate</div>
        <div class="bento-title">Corporate Gathering</div>
      </div>
    </div>
    <div class="bento-card">
      <div class="img-placeholder">Seminar</div>
      <div class="bento-overlay"></div>
      <div class="bento-info">
        <div class="bento-num">03 — Formal</div>
        <div class="bento-title">Formal Seminar</div>
      </div>
    </div>
    <div class="bento-card">
      <div class="img-placeholder">Private Event</div>
      <div class="bento-overlay"></div>
      <div class="bento-info">
        <div class="bento-num">04 — Private</div>
        <div class="bento-title">Private Event</div>
      </div>
    </div>
  </div>
</section>

<!-- PORTFOLIO -->
<section class="portfolio-section section" id="portfolio">
  <p class="section-label">Gallery</p>
  <h2 class="portfolio-h2">Portfolio<br><em>Showcase</em></h2>
  <div class="portfolio-grid">
    <div class="portfolio-item">
      <div class="img-placeholder">Stage Moments</div>
      <div class="portfolio-cap">Stage Moments</div>
    </div>
    <div class="portfolio-item">
      <div class="img-placeholder">Audience</div>
      <div class="portfolio-cap">Interaction</div>
    </div>
    <div class="portfolio-item">
      <div class="img-placeholder">Behind Scene</div>
      <div class="portfolio-cap">Behind the Scene</div>
    </div>
    <div class="portfolio-item">
      <div class="img-placeholder">Speaking</div>
      <div class="portfolio-cap">Formal Speaking</div>
    </div>
    <div class="portfolio-item">
      <div class="img-placeholder">Wedding</div>
      <div class="portfolio-cap">Wedding Atmosphere</div>
    </div>
  </div>
</section>

<!-- SIGNATURE STYLE -->
<section class="signature-section section" id="style">
  <p class="section-label">Approach</p>
  <h2 class="signature-h2">The <em>Signature</em><br>Style</h2>
  <div class="sig-grid">
    <div class="sig-card">
      <div class="sig-icon">
        <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
      </div>
      <div class="sig-title">Elegant Communication</div>
      <p class="sig-desc">Pembawaan formal yang tetap terasa hangat dan natural dalam setiap momen acara.</p>
    </div>
    <div class="sig-card">
      <div class="sig-icon">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
      </div>
      <div class="sig-title">Adaptive Presence</div>
      <p class="sig-desc">Mampu menyesuaikan suasana dengan karakter dan kebutuhan setiap acara.</p>
    </div>
    <div class="sig-card">
      <div class="sig-icon">
        <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
      </div>
      <div class="sig-title">Audience Interaction</div>
      <p class="sig-desc">Membangun energi dan kenyamanan selama acara berlangsung bersama hadirin.</p>
    </div>
    <div class="sig-card">
      <div class="sig-icon">
        <svg viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
      </div>
      <div class="sig-title">Professional Flow</div>
      <p class="sig-desc">Membantu menjaga jalannya acara tetap tertata dan sesuai dengan yang direncanakan.</p>
    </div>
  </div>
</section>

<!-- VIDEO FEATURE -->
<section class="video-section">
  <div class="video-bg"></div>
  <div class="video-pattern"></div>
  <div class="video-content">
    <p class="video-label">Showreel</p>
    <h2 class="video-h2">Captured<br><em>Moments</em></h2>
    <p class="video-desc">Highlight suasana acara dan interaksi terbaik dalam berbagai kesempatan.</p>
    <button class="play-btn" id="playBtn" aria-label="Play video">
      <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
    </button>
  </div>
</section>

<!-- VIDEO MODAL -->
<div class="modal" id="videoModal">
  <div class="modal-close" id="modalClose">✕ Close</div>
  <div class="modal-video">
    <em>Video Showreel — Coming Soon</em>
  </div>
</div>

<!-- TESTIMONIAL -->
<section class="testimonial-section section" id="testimonial">
  <p class="section-label">Testimonials</p>
  <h2 class="testi-h2">What They<br><em>Say</em></h2>
  <div class="testi-grid">
    <div class="testi-card">
      <div class="testi-quote-mark">"</div>
      <p class="testi-text">Pembawaannya tenang dan mampu menciptakan suasana yang nyaman untuk semua tamu yang hadir.</p>
      <div class="testi-author">
        <div class="testi-avatar">AN</div>
        <div>
          <div class="testi-name">Anisa Rahmawati</div>
          <div class="testi-role">Wedding Client · 2024</div>
        </div>
      </div>
    </div>
    <div class="testi-card">
      <div class="testi-quote-mark">"</div>
      <p class="testi-text">Acara terasa lebih hidup namun tetap profesional dan sesuai dengan konsep yang kami inginkan.</p>
      <div class="testi-author">
        <div class="testi-avatar">BK</div>
        <div>
          <div class="testi-name">Budi Kurniawan</div>
          <div class="testi-role">Corporate Event · 2024</div>
        </div>
      </div>
    </div>
    <div class="testi-card">
      <div class="testi-quote-mark">"</div>
      <p class="testi-text">Komunikatif dan sangat mudah diajak bekerja sama. Sangat merekomendasikan untuk acara formal maupun informal.</p>
      <div class="testi-author">
        <div class="testi-avatar">SR</div>
        <div>
          <div class="testi-name">Sari Ratnasari</div>
          <div class="testi-role">Seminar Organizer · 2023</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CTA SECTION -->
<section class="cta-section section" id="cta">
  <p class="cta-sub">Let's Collaborate</p>
  <h2 class="cta-h2">Let's Create<br><em>Memorable</em><br>Moments Together</h2>
  <p class="cta-desc">Diskusikan kebutuhan acara Anda bersama Inas Nasrulloh untuk menghadirkan pengalaman yang lebih hangat dan berkesan.</p>
  <a href="https://wa.me/628123456789" class="btn-cta-big"><span>Book Consultation</span></a>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-inner">
    <div>
      <div class="footer-logo">Inas <em>Nasrulloh</em></div>
      <p class="footer-stmt">Professional Master of Ceremony for modern events and memorable moments.</p>
    </div>
    <div class="footer-social">
      <ul class="social-list">
        <li><a href="#">Instagram</a></li>
        <li><a href="#">TikTok</a></li>
        <li><a href="#">WhatsApp</a></li>
        <li><a href="#">Email</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">© 2025 Inas Nasrulloh. All rights reserved.</p>
    <p class="footer-craft">Crafted with <span>♥</span></p>
  </div>
</footer>

<!-- SCROLL TOP -->
<button class="scroll-top" id="scrollTop" aria-label="Scroll to top">
  <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
</button>

<script>
  // Cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Nav scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Scroll reveal
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  sections.forEach(s => observer.observe(s));

  // Stagger bento cards
  const bentoCards = document.querySelectorAll('.bento-card');
  const bentoObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const cards = e.target.closest('.bento-grid')?.querySelectorAll('.bento-card') || [];
        cards.forEach((c, i) => {
          c.style.opacity = '0';
          c.style.transform = 'translateY(20px)';
          setTimeout(() => {
            c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            c.style.opacity = '1';
            c.style.transform = 'translateY(0)';
          }, 100 + i * 100);
        });
        bentoObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  if (bentoCards[0]) bentoObs.observe(bentoCards[0]);

  // Video modal
  document.getElementById('playBtn').addEventListener('click', () => {
    document.getElementById('videoModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('videoModal').classList.remove('open');
    document.body.style.overflow = '';
  });
  document.getElementById('videoModal').addEventListener('click', e => {
    if (e.target === document.getElementById('videoModal')) {
      document.getElementById('videoModal').classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Scroll top
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Stagger portfolio items
  const portItems = document.querySelectorAll('.portfolio-item');
  const portObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        portItems.forEach((item, i) => {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.97)';
          setTimeout(() => {
            item.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, i * 80);
        });
        portObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  if (portItems[0]) portObs.observe(portItems[0]);

  // Testimonial stagger
  const testiCards = document.querySelectorAll('.testi-card');
  const testiObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        testiCards.forEach((c, i) => {
          c.style.opacity = '0';
          c.style.transform = 'translateY(24px)';
          setTimeout(() => {
            c.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            c.style.opacity = '1';
            c.style.transform = 'translateY(0)';
          }, 100 + i * 120);
        });
        testiObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  if (testiCards[0]) testiObs.observe(testiCards[0]);
</script>
</body>
</html>