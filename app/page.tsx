"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";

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

function Stars() {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: "var(--rating-color)", fontSize: 20 }}>&#9733;</span>
      ))}
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [headerFixed, setHeaderFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGoTop, setShowGoTop] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [tSlide, setTSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [counter, setCounter] = useState(0);
  const [counterDone, setCounterDone] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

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

  // Counter animation for "20+"
  useEffect(() => {
    if (counterDone || !counterRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counterDone) {
          let current = 0;
          const target = 20;
          const step = () => {
            current += 1;
            setCounter(current);
            if (current < target) requestAnimationFrame(step);
            else setCounterDone(true);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(counterRef.current);
    return () => obs.disconnect();
  }, [counterDone, loading]);

  useEffect(() => {
    const i = setInterval(() => setHeroSlide((p) => (p + 1) % 3), 3000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const i = setInterval(() => setTSlide((p) => (p + 1) % 3), 4000);
    return () => clearInterval(i);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  }, []);

  const handleTiltReset = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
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

  const screens = ["screenn.png", "screenn-1.png", "screenn-2.png"];

  const testimonials = [
    { img: "testimonial_user1.png", name: "Ramya", text: "Good working with this team they completed my project and gave me on time I'm pretty much happy Thank you Unibox." },
    { img: "testimonial_user2.png", name: "Rahul Rj", text: "Happy to work in Unibox. Working environment is cool. Employees are very skilled. Great place to startup IT career. Company is working in lots of projects. Good place to develop our skills and knowledge. Thank you for this opportunity." },
    { img: "testimonial_user3.png", name: "Raja", text: "The best thing about Unibox is the response time and quality of work from them. Value for money." },
  ];

  const faqs = [
    { q: "Training and Support:", a: ["Onboarding: Offer training resources and support to help users get acquainted with the system.", "Customer Support: Provide responsive customer support for troubleshooting and questions."] },
    { q: "Mobile Access:", a: ["Mobile App: Access and manage leads on the go through a mobile app."] },
    { q: "User Permissions and Collaboration:", a: ["User Roles: Assign different roles and permissions to team members based on their responsibilities.", "Collaboration: Enable team members to collaborate on lead management activities."] },
    { q: "Lead Capture and Entry:", a: ["Form Integration: Ability to create and embed lead capture forms on your website or landing pages.", "Lead Import: Capability to manually import leads from various sources, such as CSV files."] },
  ];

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

      {/* BANNER */}
      <section className="banner_section">
        <AnimLines />
        <div className="container-main" style={{ position: "relative" }}>
          <div className="banner-row">
            <div className="banner-left" data-aos="fade-right" style={{ transitionDuration: "1.5s" }}>
              <div className="banner_text">
                <h1>
                  <span className="hero-line">Your Gateway to</span>
                  <span className="hero-line"><span className="gradient-text">AI-Powered</span></span>
                  <span className="hero-line">
                    <Image src={`${IMG}/whats.webp`} alt="WhatsApp" width={48} height={48} quality={100} style={{ display: "inline-block", verticalAlign: "middle", margin: "0 5px" }} />
                    WhatsApp Marketing
                  </span>
                </h1>
              </div>
              <div className="marquee-wrap">
                <span className="marquee-text">
                  Lead Management... &nbsp;&nbsp; Integrations... &nbsp;&nbsp; Calling... &nbsp;&nbsp; Auto Dialer... &nbsp;&nbsp; Drip Marketing... &nbsp;&nbsp; Custom Reports...
                </span>
              </div>
              <a href="/contact-us" className="puprple_btn ripple-wrap" data-aos="fade-right" style={{ transitionDuration: "1.4s" }} onClick={handleRipple}>Get Started</a>
            </div>

            <div className="banner-right" data-aos="fade-in" style={{ transitionDuration: "1.5s" }}>
              <div className="banner_slider">
                <div className="floating_icon left">
                  <Image src={`${IMG}/message_icon.png`} alt="" width={160} height={160} quality={100} />
                </div>
                <div className="floating_icon right">
                  <Image src={`${IMG}/shield_icon.png`} alt="" width={160} height={160} quality={100} />
                </div>
                <div className="frame_slides">
                  {screens.map((s, i) => (
                    <div key={i} className={`frame_slide${heroSlide === i ? " active" : ""}`}>
                      <Image src={`${IMG}/${s}`} alt={`Screen ${i + 1}`} width={305} height={610} quality={100} />
                    </div>
                  ))}
                </div>
                <div className="slider_frame">
                  <Image src={`${IMG}/mobile_frame_svg.svg`} alt="Phone" width={315} height={630} />
                </div>
              </div>
              <div className="slider_dots">
                {screens.map((_, i) => (
                  <button key={i} className={`slider_dot${heroSlide === i ? " active" : ""}`} onClick={() => setHeroSlide(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="banner_wave_wrap">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F6F4FE" />
                <stop offset="100%" stopColor="#D0C5FD" />
              </linearGradient>
            </defs>
            <path fill="url(#waveGrad)" d="M0,0 C300,180 600,180 720,100 C840,20 1100,180 1440,0 L1440,180 L0,180 Z" />
          </svg>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="row_am">
        <div className="container-main">
          <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <h2>Join <span ref={counterRef}>{counter}+ </span>Indian Companies Transforming Marketing</h2>
          </div>
          <div className="logo_slider" data-aos="fade-in" style={{ transitionDuration: "1.5s" }}>
            <div className="logo_track">
              {["jkkn.png","instanews.png","jicate.png","electwin.png","local.png","jkkn.png","instanews.png","jicate.png","electwin.png","local.png"].map((s, i) => (
                <div key={i} className="logo_item">
                  <Image src={`${IMG}/${s}`} alt="" width={120} height={50} quality={100} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="row_am features_section" id="features">
        <div className="container-wide">
          <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <h2>Why WhatsApp Marketing with<span> UNIBOX?</span></h2>
            <p><b>Fast, accurate, and fully tracked calls and messages</b></p>
          </div>
          <div className="feature_detail">
            <div className="feature_box left_data">
              <div className="data_block" data-aos="fade-right" style={{ transitionDuration: "1.5s" }}>
                <div className="icon"><Image src={`${IMG}/secure_data.png`} alt="" width={100} height={100} quality={100} /></div>
                <div><h4>Personalized Engagement</h4><p>Connect with your audience with UNIBOX&apos;s <b>AI-driven</b> WhatsApp messaging.</p></div>
              </div>
              <div className="data_block" data-aos="fade-right" style={{ transitionDuration: "1.5s" }}>
                <div className="icon"><Image src={`${IMG}/functional.png`} alt="" width={100} height={100} quality={100} /></div>
                <div><h4>24/7 AI Chatbot Support</h4><p>Engage leads at all hours, nurturing relationships with real-time, intelligent responses.</p></div>
              </div>
            </div>
            <div className="feature_box right_data">
              <div className="data_block" data-aos="fade-left" style={{ transitionDuration: "1.5s" }}>
                <div className="icon"><Image src={`${IMG}/live-chat.png`} alt="" width={100} height={100} quality={100} /></div>
                <div><h4>One-Click Outreach</h4><p>Simplify your marketing efforts with <b>one-click</b> WhatsApp messaging, reaching multiple leads instantly.</p></div>
              </div>
              <div className="data_block" data-aos="fade-left" style={{ transitionDuration: "1.5s" }}>
                <div className="icon"><Image src={`${IMG}/support.png`} alt="" width={100} height={100} quality={100} /></div>
                <div><h4>In-Depth Analytics &amp; Reporting</h4><p>Gain valuable insights into team performance, call tracking, sales trends, and custom reporting, all from UNIBOX&apos;s user-friendly dashboard.</p></div>
              </div>
            </div>
            <div className="feature_img" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
              <Image src={`${IMG}/features_frame.gif`} alt="Features" width={330} height={594} unoptimized />
            </div>
          </div>
        </div>
      </section>

      {/* LEAD SOURCES */}
      <section className="row_am why_we_section">
        <div className="container-main">
          <div className="why_inner">
            <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
              <h2><span>Get Leads From</span><br />Everywhere in one Place</h2>
              <p><b>Without doing anything at all</b></p>
            </div>
            <div className="why_grid">
              {[
                { img: "website.webp", t: "Website", d: "Capture website leads in real-time", delay: "100" },
                { img: "f.webp", t: "Facebook", d: "Capture and instantly engage with facebook leads using CRM", delay: "200" },
                { img: "whats.webp", t: "WhatsApp", d: "Capture leads from WhatsApp messages", delay: "300" },
                { img: "others.webp", t: "Others", d: "IndiaMart, justdial and 16 other portals", delay: "400" },
              ].map((x) => (
                <div key={x.t} className="why_box" data-aos="fade-up" data-aos-delay={x.delay} style={{ transitionDuration: "1.5s" }}>
                  <div className="icon"><Image src={`${IMG}/${x.img}`} alt={x.t} width={200} height={200} quality={100} /></div>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REPORTING */}
      <section className="row_am">
        <div className="container-main">
          <div className="modern_row">
            <div className="modern_left">
              <div className="section_title text-left" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
                <h2>Customizable <span>Reporting and Metrics Analysis</span></h2>
                <p><b>In order to make informed improvements, enabling appropriate actions</b></p>
              </div>
              <ul className="design_block">
                {[
                  { t: "Continuous Tracking", d: "Monitor key metrics consistently to gauge performance and progress over time" },
                  { t: "Comparative Analysis", d: "Compare current performance against past benchmarks or industry standards for valuable context" },
                  { t: "Strategic Incentives", d: "Use performance data to create effective incentives that motivate and reward your team's achievements" },
                  { t: "Custom Reports", d: "Monitor daily, weekly and monthly sales of the whole team from A single screen" },
                ].map((x, i) => (
                  <li key={x.t} data-aos="fade-up" data-aos-delay={String(i * 150)} style={{ transitionDuration: "1.5s" }}><h4>{x.t}</h4><p>{x.d}</p></li>
                ))}
              </ul>
            </div>
            <div className="modern_right" data-aos="fade-in" style={{ transitionDuration: "1.5s" }}>
              <div className="ui_images">
                <Image src={`${IMG}/modern01.png`} alt="" width={320} height={360} quality={100} className="moving_position_animatin" style={{ width: "320px", height: "auto" }} />
                <Image src={`${IMG}/secure_data.png`} alt="" width={100} height={100} quality={100} className="moving_position_animatin float_img" style={{ animationDelay: "1s", width: "100px", height: "100px" }} />
                <Image src={`${IMG}/modern02.png`} alt="" width={190} height={190} quality={100} className="moving_position_animatin float_img" style={{ animationDelay: "2s", width: "190px", height: "auto" }} />
                <Image src={`${IMG}/modern03.png`} alt="" width={250} height={200} quality={100} className="moving_position_animatin float_img" style={{ animationDelay: "3s", width: "250px", height: "auto" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTOMATION STEPS */}
      <section className="row_am" id="how_it_work">
        <div className="container-main">
          <div className="how_it_inner">
            <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
              <h2><span>Automate</span><br />Routine Tasks</h2>
              <p><b>Focus on What Matters</b></p>
            </div>
            <ul className="step_list">
              {[
                { n: "01", t: "Welcome Messages", d: "Create a memorable first impression", img: "01.jpg" },
                { n: "02", t: "Lead Assignment", d: "Automatically assign and distribute leads to multiple team members", img: "02.webp" },
                { n: "03", t: "Scheduling", d: "Send timely updates and wishes to leads", img: "03.webp" },
                { n: "04", t: "Drip Marketing", d: "Send WhatsApp newsletter to leads", img: "04.jpg" },
              ].map((s, i) => (
                <li key={s.n} className="step_item">
                  <div className="step_text" data-aos={i % 2 === 0 ? "fade-right" : "fade-left"} style={{ transitionDuration: "1.5s" }}>
                    <h4>{s.t}</h4><p>{s.d}</p>
                  </div>
                  <div className="step_number"><h3>{s.n}</h3></div>
                  <div className="step_img" data-aos={i % 2 === 0 ? "fade-left" : "fade-right"} style={{ transitionDuration: "1.5s" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${IMG}/${s.img}`} alt={s.t} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="row_am">
        <div className="container-main" style={{ maxWidth: 1000 }}>
          <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <h2><span>FAQ</span> -</h2>
            <p><b>Why choose UNIBOX?</b></p>
          </div>
          <div>
            {faqs.map((f, i) => (
              <div key={i} className="faq_card" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
                <div className={`faq_header${openFaq === i ? " active" : ""}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <h4>{f.q}</h4>
                  <span className="icon_faq">+</span>
                </div>
                <div className={`faq_body${openFaq === i ? " open" : ""}`}>
                  <div className="faq_body_inner">
                    {f.a.map((t, j) => <p key={j}>{t}</p>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="row_am" id="integrations">
        <div className="container-main">
          <div className="section_title" data-aos="fade-in" style={{ transitionDuration: "1.5s" }}>
            <h2><span>Engage With Potential Leads</span><br />On The Platforms They Prefer</h2>
            <p><b>Integrating AI WhatsApp features and advanced Automation</b></p>
          </div>
          <div className="story_grid">
            {[
              { img: "templates.webp", t: "Templates", d: "To send personalised messages to leads within seconds" },
              { img: "1-Click.webp", t: "1-Click", d: "To send WhatsApp messages without saving numbers" },
              { img: "officialapi.webp", t: "Official API", d: "To Send WhatsApp messages with buttons" },
              { img: "chat.webp", t: "Chatbot", d: "To engage with leads 24x7" },
              { img: "broadcasting.webp", t: "Broadcasting", d: "To Engage multiple leads in one click" },
            ].map((x, i) => (
              <div key={x.t} className="story_box" data-aos="fade-up" data-aos-delay={String(i * 100)} style={{ transitionDuration: "1.5s" }} onMouseMove={handleTilt} onMouseLeave={handleTiltReset}>
                <div className="story_img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${IMG}/${x.img}`} alt={x.t} />
                  <span>Unibox</span>
                </div>
                <div className="story_text">
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                  <a href="#">Get Started Now!</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="row_am">
        <div className="container-main">
          <div className="section_title" data-aos="fade-up" style={{ transitionDuration: "1.5s" }}>
            <h2>What Our <span>Customer Say</span></h2>
          </div>
          <div className="testimonial_block" data-aos="fade-in" style={{ transitionDuration: "1.5s" }}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`t_slide${tSlide === i ? " active" : ""}`}>
                <div className="testimonial_slide_box">
                  <Stars />
                  <p className="review">&ldquo; {t.text} &rdquo;</p>
                  <div className="testimonial_img">
                    <Image src={`${IMG}/${t.img}`} alt={t.name} width={90} height={90} quality={100} />
                  </div>
                  <h3>{t.name}</h3>
                </div>
              </div>
            ))}
            <div className="slider_dots" style={{ marginTop: 20 }}>
              {testimonials.map((_, i) => (
                <button key={i} className={`slider_dot${tSlide === i ? " active" : ""}`} onClick={() => setTSlide(i)} />
              ))}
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
