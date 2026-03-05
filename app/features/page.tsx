"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const IMG = "https://unibox.live/wp-content/themes/unibox/images";

function AnimLines({ dark }: { dark?: boolean }) {
  return (
    <div className={`anim_line${dark ? " dark_bg" : ""}`}>
      {[...Array(18)].map((_, i) => (
        <span key={i}>
          <Image src={`${IMG}/anim_line.png`} alt="" width={9} height={9} />
        </span>
      ))}
    </div>
  );
}

function FloatingShapes() {
  return (
    <div className="floating_shapes">
      <span className="shape shape_circle" />
      <span className="shape shape_ring" />
      <span className="shape shape_dot" />
      <span className="shape shape_circle" />
      <span className="shape shape_ring" />
      <span className="shape shape_dot" />
      <span className="shape shape_circle" />
      <span className="shape shape_ring" />
      <span className="shape shape_dot" />
      <span className="shape shape_circle" />
      <span className="shape shape_ring" />
      <span className="shape shape_dot" />
    </div>
  );
}

const featureSections = [
  {
    titleSpan: "SALES MANAGEMENT",
    titleRest: "MADE SUPER EASY",
    items: [
      { icon: "icon-table", name: "Excel upload" },
      { icon: "icon-facebook", name: "Facebook Auto Lead Capture" },
      { icon: "icon-api-integration", name: "Custom API Integration" },
      { icon: "icon-distribution", name: "Automatic Lead Distribution" },
    ],
  },
  {
    titleSpan: "BASICS: YOUR DAY-TO-DAY",
    titleRest: "SALES ACTIVITIES ON STEROIDS",
    items: [
      { icon: "icon-whatsapp-notification-i", name: "WhatsApp Notifications" },
      { icon: "icon-phone-call-i", name: "Autodialer" },
      { icon: "icon-click-to-call", name: "Click-to-call from Web" },
      { icon: "icon-microphone", name: "Call Recording" },
      { icon: "icon-whatsapp-i", name: "1-Click WhatsApp" },
      { icon: "icon-comment", name: "1-Click SMS/Email" },
      { icon: "icon-bell-on", name: "Follow-up Reminders" },
      { icon: "icon-push-notification", name: "Push Notification" },
      { icon: "icon-payment", name: "Payment Creation" },
    ],
  },
  {
    titleSpan: "REPORTS THAT MATTER",
    titleRest: "FOR YOUR BUSINESS",
    items: [
      { icon: "icon-clock-i", name: "Hour-by-hour Report" },
      { icon: "icon-bar-chart", name: "Daily Reports" },
      { icon: "icon-clipboard-check", name: "Leaderboard Report" },
      { icon: "icon-reports", name: "Sales Report" },
      { icon: "icon-users", name: "Agents Report" },
      { icon: "icon-pie-chart", name: "Custom Report" },
    ],
  },
  {
    titleSpan: "BULK OPERATIONS AND AUTOMATION",
    titleRest: "FOR REPETITIVE TASKS",
    items: [
      { icon: "icon-users", name: "Lead Management" },
      { icon: "icon-edit-lead", name: "Bulk Edit Leads" },
      { icon: "icon-megaphone", name: "WhatsApp Bulk Marketing" },
      { icon: "icon-chatbubble-working", name: "Send Instant Welcome Messages" },
      { icon: "icon-code-fork", name: "Set Triggers & Workflows" },
      { icon: "icon-whatsapp-i", name: "WhatsApp Automation" },
    ],
  },
  {
    titleSpan: "AND IF YOU GET",
    titleRest: "STUCK ANYWHERE",
    items: [
      { icon: "icon-user-headset", name: "Tech Support" },
    ],
  },
];

export default function Features() {
  const [loading, setLoading] = useState(true);
  const [headerFixed, setHeaderFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGoTop, setShowGoTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setHeaderFixed(window.scrollY >= 250);
      setShowGoTop(window.scrollY > 750);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (loading) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            const d = el.getAttribute("data-aos-delay");
            if (d) setTimeout(() => el.classList.add("aos-animate"), +d);
            else el.classList.add("aos-animate");
          } else {
            el.classList.remove("aos-animate");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-aos]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, []);

  return (
    <>
      {/* PRELOADER */}
      <div className={`preloader${loading ? "" : " hidden"}`}>
        <div className="loader" />
      </div>

      {/* SCROLL PROGRESS BAR */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* HEADER */}
      <header className={`site-header${headerFixed ? " fixed" : ""}`}>
        <div className="container-main">
          <div className="header-inner">
            <a href="/">
              <Image src={`${IMG}/logo.png`} alt="Unibox" width={140} height={40} quality={100} priority />
            </a>
            <nav className="nav-desktop">
              <a href="/" className="nav-link">Home</a>
              <a href="/features" className="nav-link active">Features</a>
              <a href="/pricing" className="nav-link">Pricing</a>
              <a href="/integrations" className="nav-link">Integrations</a>
              <a href="/contact-us" className="nav-link">Contact Us</a>
            </nav>
            <div className={`toggle-wrap${menuOpen ? " active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
              <span className="toggle-bar" />
            </div>
            <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
              <a href="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/features" className="nav-link" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="/pricing" className="nav-link" onClick={() => setMenuOpen(false)}>Pricing</a>
              <a href="/integrations" className="nav-link" onClick={() => setMenuOpen(false)}>Integrations</a>
              <a href="/contact-us" className="nav-link" onClick={() => setMenuOpen(false)}>Contact Us</a>
              <a href="/contact-us" className="nav-btn ripple-wrap" onClick={(e) => { handleRipple(e); setMenuOpen(false); }}>GET STARTED</a>
            </div>
          </div>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="bred_crumb">
        <div className="container-main" style={{ position: "relative" }}>
          <span className="banner_shape1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/banner-shape1.png`} alt="" />
          </span>
          <span className="banner_shape2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/banner-shape2.png`} alt="" />
          </span>
          <span className="banner_shape3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/banner-shape3.png`} alt="" />
          </span>
          <div className="bred_text">
            <h1>Features</h1>
            <ul>
              <li><a href="/">Home</a></li>
              <li><span>&raquo;</span></li>
              <li>Features</li>
            </ul>
          </div>
        </div>
      </div>

      {/* FLOATING SHAPES */}
      <FloatingShapes />

      {/* FEATURE SECTIONS */}
      {featureSections.map((section, sIdx) => (
        <section key={sIdx} className="row_am review_list_section">
          <div className="container-main">
            <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
              <h2><span>{section.titleSpan} </span><br />{section.titleRest}</h2>
            </div>
            <div className="review_grid">
              {section.items.map((item, i) => (
                <div key={i} className="review_box" data-aos="fade-up" data-aos-delay={String(i * 100)} style={{ transitionDuration: "1.5s" }}>
                  <div className="reviewer">
                    <div className="avtar">
                      <i className={item.icon}></i>
                    </div>
                    <div className="text">
                      <h3>{item.name}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* FOOTER */}
      <footer>
        <div className="top_footer" id="contact">
          <AnimLines dark />
          <div className="container-main">
            <div className="footer_grid">
              <div>
                <div className="footer_logo">
                  <Image src={`${IMG}/footer_logo.png`} alt="Unibox" width={140} height={40} quality={100} />
                </div>
                <ul>
                  <li><a href="mailto:admin@unibox.jicate.solutions">admin@unibox.jicate.solutions</a></li>
                  <li><a href="tel:+919943272666">+919943272666</a></li>
                </ul>
              </div>
              <div>
                <h3>Useful Links</h3>
                <ul>
                  <li><a href="/">Home</a></li>
                  <li><a href="/features">Features</a></li>
                  <li><a href="/integrations">Integrations</a></li>
                  <li><a href="/pricing">Pricing</a></li>
                  <li><a href="/contact-us">Contact us</a></li>
                </ul>
              </div>
              <div>
                <h3>FAQs</h3>
                <ul>
                  <li><a href="#">These 6 parts</a></li>
                  <li><a href="#">Leads:</a></li>
                  <li><a href="#">Team:</a></li>
                  <li><a href="#">Sales:</a></li>
                </ul>
              </div>
              <div>
                <h3>Follow Us</h3>
                <ul className="social_media">
                  {[
                    <path key="fb" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
                    <path key="tw" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />,
                    <path key="ig" d="M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm4.5-7.5a1 1 0 110-2 1 1 0 010 2z" />,
                    <path key="pi" d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />,
                  ].map((icon, i) => (
                    <li key={i}>
                      <a href="#" className="social_icon">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">{icon}</svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom_footer">
          <div className="container-main">
            <div className="bottom_inner">
              <p>&copy; Copyrights 2024. All rights reserved.</p>
              <p>Design &amp; developed by <a href="#">JICATE SOLUTIONS</a></p>
            </div>
          </div>
        </div>
      </footer>

      {/* GO TO TOP */}
      <div className={`go_top${showGoTop ? " visible" : ""}`} onClick={scrollToTop}>
        <Image src={`${IMG}/go_top.png`} alt="Go to top" width={40} height={40} quality={100} />
      </div>
    </>
  );
}
