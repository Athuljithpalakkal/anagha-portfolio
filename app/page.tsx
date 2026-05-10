"use client";

import { useEffect, useMemo, useState } from "react";
import LiquidEther from "../components/LiquidEther";
import ChromaGrid, { ChromaGridItem } from "../components/ChromaGrid";

const liquidPalette = ["var(--primary)", "var(--accent)", "var(--highlight)"];
const navItems = [
  { label: "Home", href: "#top" },
  { label: "Experience", href: "#experience" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "SEO", href: "#seo" },
  { label: "Creative", href: "#creative" },
  { label: "Contact", href: "#contact" }
];

const stats = [
  { value: "248+", label: "Leads in a single campaign" },
  { value: "INR 6.18", label: "Lowest cost per lead" },
  { value: "3+", label: "Years of experience" },
  { value: "6+", label: "Brands managed" }
];

const skills = [
  "SEO",
  "Meta Ads",
  "Social Media",
  "Content Writing",
  "Graphic Design",
  "YouTube SEO",
  "Lead Generation",
  "Google Ads"
];

const experiences = [
  {
    role: "Digital Marketing Executive",
    company: "Baf Furniture",
    period: "Oct 2025 - Mar 2026",
    location: "Dubai, UAE",
    points: [
      "Managed paid and organic campaigns for furniture promotions.",
      "Optimized ad spending for better lead quality and lower CPL.",
      "Planned content and social publishing calendars."
    ]
  },
  {
    role: "Social Media Manager",
    company: "Nexxa Corporates",
    period: "Kerala, India",
    location: "On-site",
    points: [
      "Built social plans across Instagram and Facebook channels.",
      "Increased engagement by improving creative consistency.",
      "Handled campaign reporting for monthly reviews."
    ]
  },
  {
    role: "Digital Marketing Analyst",
    company: "Dotcom Creatives",
    period: "Kerala, India",
    location: "Agency",
    points: [
      "Executed lead generation campaigns for multiple clients.",
      "Improved conversion funnels using audience segmentation.",
      "Created client-ready reports with performance insights."
    ]
  },
  {
    role: "Digital Marketing Intern",
    company: "Motion Digital Ads",
    period: "Kerala, India",
    location: "Internship",
    points: [
      "Supported SEO and keyword research for local businesses.",
      "Assisted with content writing and basic ad setup.",
      "Learned campaign tracking and reporting workflows."
    ]
  }
];

const campaigns = [
  {
    id: "campaign-1",
    title: "Campaign 1 - Learning phase",
    insight:
      "INR 170/day budget. Reached 8,454 people and generated 49 leads while establishing audience learnings.",
    metrics: [
      { label: "Leads", value: "49" },
      { label: "Reach", value: "8,454" },
      { label: "Impressions", value: "22,186" },
      { label: "CPC", value: "INR 3.76" }
    ]
  },
  {
    id: "campaign-2",
    title: "Campaign 2 - Best ROI",
    insight:
      "Generated 248 leads at INR 6.18/lead with a total spend of INR 1,532.86 and the best ROI across campaigns.",
    metrics: [
      { label: "Leads", value: "248" },
      { label: "Reach", value: "8,778" },
      { label: "Cost per lead", value: "INR 6.18" },
      { label: "Lowest CPC", value: "INR 2.35" }
    ]
  },
  {
    id: "campaign-3",
    title: "Campaign 3 - Optimized",
    insight:
      "INR 150/day budget. Generated 122 leads at INR 11.49/lead while refining creatives and targeting.",
    metrics: [
      { label: "Leads", value: "122" },
      { label: "Reach", value: "7,471" },
      { label: "Cost per lead", value: "INR 11.49" },
      { label: "CPC", value: "INR 3.22" }
    ]
  }
];

const seoProjects = [
  {
    brand: "House Hunters Dubai",
    niche: "Real Estate",
    wins: [
      "Targeted high-volume local broker keywords.",
      "Improved on-page structure and internal linking.",
      "Scaled off-page and content support activities."
    ]
  },
  {
    brand: "Alookaran Jewellery",
    niche: "E-commerce",
    wins: [
      "Maintained top rankings for silver anklet keywords.",
      "Built backlinks and social bookmarking cadence.",
      "Improved organic visibility for product-led pages."
    ]
  },
  {
    brand: "Kajah Tea",
    niche: "FMCG",
    wins: [
      "Moved target keywords from deep pages to better positions.",
      "Expanded non-brand keyword coverage.",
      "Improved visibility for private-label search terms."
    ]
  }
];

const creativeWork = [
  { title: "5Elements - Strength Game", image: "/images/design/di1.jpg" },
  { title: "Gem Plast - Winner Race", image: "/images/design/di8.jpg" },
  { title: "Gem Plast - People's Award", image: "/images/design/di3.jpg" },
  { title: "Gem Plast - Plaster Like a Pro", image: "/images/design/di4.jpg" },
  { title: "Gem Plast - Cement vs Gypsum", image: "/images/design/di2.jpg" },
  { title: "Aldin Holidays - Maldives", image: "/images/design/di5.jpg" },
  { title: "Aldin Holidays - Dubai", image: "/images/design/di6.jpg" },
  { title: "Aldin Holidays - Thailand", image: "/images/design/di7.jpg" },
  { title: "Kalyanis Catering", image: "/images/design/di9.jpg" },
  { title: "Kalyanis - Naadan Ruchi", image: "/images/design/di10.jpg" }
];

const chromaPalette = [
  { border: "#6b38d4", gradient: "linear-gradient(145deg, #6b38d4, #150a2f)" },
  { border: "#8b66e8", gradient: "linear-gradient(170deg, #8455ef, #140b2a)" },
  { border: "#3a2f56", gradient: "linear-gradient(155deg, #51358f, #11091f)" }
];

const creativeChromaItems: ChromaGridItem[] = creativeWork.map((item, index) => {
  const palette = chromaPalette[index % chromaPalette.length];
  return {
    image: item.image,
    title: item.title,
    subtitle: "Campaign Creative",
    handle: `#${(index + 1).toString().padStart(2, "0")}`,
    borderColor: palette.border,
    gradient: palette.gradient
  };
});

const education = [
  {
    year: "2023",
    title: "Advance Diploma in Digital Marketing",
    school: "Dotin Digital Academy, Thrissur"
  },
  {
    year: "2020-2023",
    title: "BSc Computer Science",
    school: "Paramekkav College of Arts and Science, Calicut University"
  },
  {
    year: "2018-2020",
    title: "Higher Secondary - Computer Science",
    school: "Arimpur HSS, Thrissur"
  }
];

export default function Page() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isMobile, setIsMobile] = useState(false);
  const [activeNavHref, setActiveNavHref] = useState("#top");
  const [activeCampaign, setActiveCampaign] = useState(campaigns[0].id);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const syncMobile = () => setIsMobile(media.matches);

    syncMobile();
    media.addEventListener("change", syncMobile);
    return () => media.removeEventListener("change", syncMobile);
  }, []);

  useEffect(() => {
    const key = "portfolio-theme";
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const stored = localStorage.getItem(key) as "light" | "dark" | null;
    const initial = stored || system;
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
  }, []);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${(index % 8) * 70}ms`);
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncHash = () => {
      setActiveNavHref(window.location.hash || "#top");
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const sectionIds = navItems
      .map((item) => item.href)
      .filter((href) => href.startsWith("#") && href !== "#top")
      .map((href) => href.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveNavHref(`#${visible[0].target.id}`);
        } else if (window.scrollY < 120) {
          setActiveNavHref("#top");
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.2, 0.45, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (window.scrollY < 120) {
        setActiveNavHref("#top");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-row">
          <a href="#top" className="brand">
            Anagha VS
          </a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={activeNavHref === item.href ? "is-active" : ""}
                    onClick={() => setActiveNavHref(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button className="theme-toggle" type="button" aria-pressed={theme === "dark"} onClick={onToggleTheme}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-liquid" aria-hidden="true">
            <LiquidEther
              colors={liquidPalette}
              mouseForce={10}
              cursorSize={100}
              isViscous
              viscous={30}
              iterationsViscous={20}
              iterationsPoisson={20}
              resolution={0.45}
              isBounce={false}
              autoDemo={false}
              autoSpeed={0.2}
              autoIntensity={0.9}
              takeoverDuration={0.25}
              autoResumeDelay={5000}
              autoRampDuration={0.8}
              color0="var(--primary)"
              color1="var(--accent)"
              color2="var(--highlight)"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          <div className="container hero-grid">
            <div className="hero-content" data-reveal>
              <p className="eyebrow">Available for freelance and full-time</p>
              <h1 className="hero-title">
                Turning attention into
                <span className="hero-title-accent">qualified leads</span>
                for ambitious brands.
              </h1>
              <p className="hero-copy">
                I design high-performing campaigns that blend strong creative direction with precise targeting across paid ads,
                SEO, and social media.
              </p>
              <div className="button-row">
                <a href="#campaigns" className="button button-primary">
                  View Work
                </a>
                <a href="#contact" className="button button-ghost">
                  Get in Touch
                </a>
              </div>
              <ul className="hero-proof">
                <li>
                  <strong>248+</strong>
                  <span>Leads in a single campaign</span>
                </li>
                <li>
                  <strong>INR 6.18</strong>
                  <span>Lowest cost per lead achieved</span>
                </li>
                <li>
                  <strong>86%</strong>
                  <span>Reduction in CPL in best run</span>
                </li>
              </ul>
              <ul className="chip-list">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="hero-side">
              <p className="hero-side-kicker">Campaign Impact Snapshot</p>
              <div className="stat-grid">
                {stats.map((item) => (
                  <article key={item.label} className="card stat-card">
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </article>
                ))}
              </div>
              <div className="hero-floating-tags" aria-hidden="true">
                <span>Creative + Data</span>
                <span>Performance Focused</span>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Career</p>
              <h2 className="section-title">Work Experience</h2>
              <p className="section-copy">
                From internship to executive roles, I have managed campaigns for businesses across India and the UAE.
              </p>
            </div>
            <div className="experience-grid">
              {experiences.map((item) => (
                <article key={`${item.company}-${item.role}`} className="card experience-card" data-reveal>
                  <p className="kicker">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p className="meta">
                    {item.location} - {item.period}
                  </p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="campaigns" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Paid Ads</p>
              <h2 className="section-title">Campaign Results</h2>
              <p className="section-copy">Performance snapshots from lead generation campaigns.</p>
            </div>
            {!isMobile && (
              <div className="campaign-tabs" role="tablist" aria-label="Campaign tabs" data-reveal>
                {campaigns.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`tab-button ${activeCampaign === item.id ? "is-active" : ""}`}
                    data-tab-button={item.id}
                    aria-selected={activeCampaign === item.id}
                    onClick={() => setActiveCampaign(item.id)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            )}
            {campaigns.map((item) => (
              <article
                key={item.id}
                className={`card campaign-panel ${activeCampaign === item.id || isMobile ? "is-active" : ""}`}
                data-tab-panel={item.id}
                hidden={!isMobile && activeCampaign !== item.id}
                data-reveal
              >
                <div className="metric-grid">
                  {item.metrics.map((metric) => (
                    <div key={`${item.id}-${metric.label}`} className="metric-card">
                      <p>{metric.label}</p>
                      <h3>{metric.value}</h3>
                    </div>
                  ))}
                </div>
                <p className="insight">{item.insight}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="seo" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Search</p>
              <h2 className="section-title">SEO Projects</h2>
              <p className="section-copy">Keyword strategy and rank movement with trackable outcomes.</p>
            </div>
            <div className="seo-grid">
              {seoProjects.map((project) => (
                <article key={project.brand} className="card seo-card" data-reveal>
                  <p className="kicker">{project.niche}</p>
                  <h3>{project.brand}</h3>
                  <ul>
                    {project.wins.map((win) => (
                      <li key={win}>{win}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="creative" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Creative</p>
              <h2 className="section-title">Graphic Design Work</h2>
              <p className="section-copy">Selected ad creatives and posters from live brand campaigns.</p>
            </div>
            <div data-reveal>
              <ChromaGrid items={creativeChromaItems} radius={300} damping={0.45} fadeOut={0.6} ease="power3.out" />
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Education</p>
              <h2 className="section-title">Academic Background</h2>
            </div>
            <div className="timeline">
              {education.map((item) => (
                <article key={`${item.year}-${item.title}`} className="timeline-item" data-reveal>
                  <p className="timeline-year">{item.year}</p>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.school}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <article className="card contact-card" data-reveal>
              <p className="eyebrow">Let&apos;s Connect</p>
              <h2 className="section-title">Ready to grow your brand together?</h2>
              <p className="section-copy">
                Available for freelance projects, full-time opportunities, and strategic collaborations.
              </p>
              <div className="button-row">
                <a className="button button-primary" href="mailto:anaghashaju018@gmail.com">
                  anaghashaju018@gmail.com
                </a>
                <a className="button button-ghost" href="tel:+971567545879">
                  +971 56 754 5879
                </a>
                <a
                  className="button button-ghost"
                  href="https://www.linkedin.com/in/anagha-shaju-81866a27a/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Crafted by Anagha VS - Digital Marketing Portfolio {currentYear}</p>
        </div>
      </footer>
    </>
  );
}
