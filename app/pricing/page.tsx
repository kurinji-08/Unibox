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

function FeatureLabelsColumn() {
  return (
    <div className="pricing_block">
      <div className="icon"></div>
      <div className="pkg_name">
        <h3>Basic CRM</h3>
        <span>Dialer, WhatsApp, SMS, E-mail, Call Logs, Call recording</span>
      </div>
      <div className="pkg_name">
        <h3>Storage Space</h3>
        <span>For files, Call recording and more</span>
      </div>
      <div className="pkg_name">
        <h3>Automation</h3>
        <span>Auto-lead capture, Details auto-update, WhatsApp features</span>
      </div>
      <div className="pkg_name">
        <h3>WhatsApp chat sync</h3>
        <span>Lead creation from WhatsApp chats</span>
      </div>
      <div className="pkg_name">
        <h3>Integrations</h3>
        <span>Facebook, Instagram, WhatsApp, Google Ads, Google forms, Website, and many more...</span>
      </div>
      <div className="pkg_name">
        <h3>Whatsapp Cloud API</h3>
        <span>Bulk WhatsApp, Incoming message capture, Chatbot, Support</span>
      </div>
      <div className="pkg_name">
        <h3>Support</h3>
        <span>Demo and Business consulting</span>
      </div>
      <div className="pkg_name">
        <h3>Custom Development</h3>
        <span>Integrations, Features, and more</span>
      </div>
    </div>
  );
}

function BenefitsColumn({ planName, planSub, price }: { planName: string; planSub: string; price: string }) {
  return (
    <div className="pricing_block highlited_block">
      <div className="pkg_name">
        <h3>{planName}</h3>
        <span>{planSub}</span>
      </div>
      <span className="price">{price}</span>
      <span className="per_user">PER USER PER MONTH</span>
      <ul className="benifits">
        <li><p>Unlimited</p></li>
        <li><p>1 GB/License/Mo<br /><span className="weone">Upgradable upto 10gb</span></p></li>
        <li><p>10p/Task<br /><span className="weone">After 1000 free tasks</span></p></li>
        <li><p>Yes<br /><span className="weone">Charged Separately</span></p></li>
        <li><p>Fully Available<br /><span className="weone">Check details</span></p></li>
        <li><p>Unlimited Contacts<br /><span className="weone">WhatsApp API charges extra</span></p></li>
        <li><p>Chat + Zoom*<br /><span className="weone">2 hours zoom per month</span></p></li>
        <li><p>Charged Separately<br /><span className="weone">Get in touch for details</span></p></li>
      </ul>
      <a href="#" className="white_btn">BUY NOW</a>
    </div>
  );
}

function EnterpriseColumn() {
  return (
    <div className="pricing_block">
      <div className="pkg_name">
        <span>Enterprise</span>
        <h3>Custom Pricing</h3>
        <span>Custom Billing</span>
      </div>
      <ul className="benifits divi">
        <li>
          <p>Got a team of <b>50+ members?</b> Reach out for personalized plan options</p>
        </li>
      </ul>
      <a href="#" className="white_btn">Contact us</a>
    </div>
  );
}

export default function Pricing() {
  const [loading, setLoading] = useState(true);
  const [headerFixed, setHeaderFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGoTop, setShowGoTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAnnual, setIsAnnual] = useState(false);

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
              <a href="/features" className="nav-link">Features</a>
              <a href="/pricing" className="nav-link active">Pricing</a>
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
            <h1>Pricing</h1>
            <ul>
              <li><a href="/">Home</a></li>
              <li><span>&raquo;</span></li>
              <li>Pricing</li>
            </ul>
          </div>
        </div>
      </div>

      {/* PRICING SECTION */}
      <section className="row_am pricing_section" id="pricing">
        <div className="container-main">
          <div className="section_title" data-aos="fade-up" data-aos-delay="300" style={{ transitionDuration: "1.5s" }}>
            <h2>Easy Plans For <span>Everyone</span></h2>
            <p>Do Less, Sell More, Track Everything</p>
          </div>

          {/* Toggle */}
          <div className="toggle_block" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <span className={`month${!isAnnual ? " active" : ""}`}>Quarter</span>
            <div className="tog_block" onClick={() => setIsAnnual(!isAnnual)}>
              <span className={`tog_btn${isAnnual ? " month_active" : ""}`}></span>
            </div>
            <span className={`years${isAnnual ? " active" : ""}`}>Annual</span>
            <span className="offer">50% off</span>
          </div>

          {/* Monthly/Quarter Plan */}
          <div className={`pricing_pannel monthly_plan${!isAnnual ? " active" : ""}`} data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <div className="pricing_row">
              <FeatureLabelsColumn />
              <BenefitsColumn planName="Quarter" planSub="Billed Quarterly" price={"\u20B9849/-"} />
              <EnterpriseColumn />
            </div>
          </div>

          {/* Annual Plan */}
          <div className={`pricing_pannel yearly_plan${isAnnual ? " active" : ""}`} data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <div className="pricing_row">
              <FeatureLabelsColumn />
              <BenefitsColumn planName="Annual" planSub="Billed Annually" price={"\u20B9599/-"} />
              <EnterpriseColumn />
            </div>
          </div>
        </div>
      </section>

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
