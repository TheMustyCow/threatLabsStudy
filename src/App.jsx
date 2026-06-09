import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe2,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";

const navItems = [
  ["Story", "story"],
  ["Research", "research"],
  ["Process", "process"],
  ["Outcome", "outcome"],
  ["Reflection", "reflection"],
  ["Evidence", "evidence"],
];

const sources = [
  {
    tag: "Password research",
    title: "Tom's Guide - Should you use a password manager?",
    link: "https://www.tomsguide.com/us/password-manager-pros-cons,news-19018.html",
    text: "Used to support password management research and explain why storing passwords safely matters.",
  },
  {
    tag: "Phishing education",
    title: "CISA - Secure Our World: Recognize and Report Phishing",
    link: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
    text: "Used as a trusted cybersecurity source for clear phishing awareness and reporting guidance.",
  },
  {
    tag: "AI cyber risk",
    title: "CrowdStrike - Social Engineering and AI",
    link: "https://www.crowdstrike.com/en-us/cybersecurity-101/social-engineering/ai-social-engineering/",
    text: "Used to connect Threat Labs to newer risks where AI can make social engineering more convincing.",
  },
  {
    tag: "Process research",
    title: "DeepWiki - Phaser Overview",
    link: "https://deepwiki.com/phaserjs/phaser/1-phaser-overview",
    text: "Used during the rejected game experiment to understand whether Phaser could support interaction.",
  },
];

const timeline = [
  {
    title: "ChatGPT ideation",
    text: "I refined the cybersecurity education idea into a focused website concept with topic areas and learning goals.",
  },
  {
    title: "Figma Make draft",
    text: "I used inspiration and a stronger prompt to generate an early visual direction for a cybersecurity learning lab.",
  },
  {
    title: "Codex implementation",
    text: "Codex with GPT-5.5 helped turn the direction into a working React website for Threat Labs.",
  },
  {
    title: "Manual review",
    text: "I reviewed outputs, found inconsistencies, revised weak parts, and kept only what fit the project goals.",
  },
  {
    title: "Experiment rejection",
    text: "The Phaser game technically worked, but I rejected it because it felt disconnected from the learning purpose.",
  },
];

const productPages = [
  "Threats",
  "Phishing",
  "Network and Data",
  "Passwords",
  "Two-Factor Authentication",
  "Review",
];

const screenshotSlots = [
  {
    title: "Threat Labs homepage",
    note: "Homepage screenshot from the final Threat Labs site.",
    src: "/screenshots/threatLabsHome.png",
  },
  {
    title: "Phishing detector page",
    note: "Example of the interactive learning direction inside the final Threat Labs product.",
    src: "/screenshots/phishing.png",
  },
  {
    title: "Vercel deployment",
    note: "Screenshot showing the successful Vercel deployment.",
    src: "/screenshots/vercelDeploy.png",
  },
];

const evidence = [
  ["Project interview notes", "Source of truth for the project story, process, authorship, and reflection."],
  ["Design direction notes", "Used to guide the professional grey-blue visual style and avoid generic cyber cliches."],
  ["Product screenshots", "Homepage, phishing detector page, and Vercel deployment screenshots are included."],
];

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });
  const [activeSection, setActiveSection] = useState("story");
  const [bubbleStyle, setBubbleStyle] = useState({ opacity: 0 });
  const autoScrollRef = useRef(false);
  const autoScrollTargetRef = useRef(null);
  const autoScrollTimerRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateBubble = () => {
      const nav = navRef.current;
      const link = linkRefs.current[activeSection];

      if (!nav || !link) return;

      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      const navStyles = window.getComputedStyle(nav);
      const navPaddingLeft = Number.parseFloat(navStyles.paddingLeft) || 0;
      const navPaddingTop = Number.parseFloat(navStyles.paddingTop) || 0;

      setBubbleStyle({
        opacity: 1,
        transform: `translate(${linkBox.left - navBox.left - navPaddingLeft}px, ${
          linkBox.top - navBox.top - navPaddingTop
        }px)`,
        width: `${linkBox.width}px`,
        height: `${linkBox.height}px`,
      });
    };

    updateBubble();
    window.addEventListener("resize", updateBubble);
    return () => window.removeEventListener("resize", updateBubble);
  }, [activeSection]);

  useEffect(() => {
    const getCurrentSection = () => {
      let current = "story";
      const marker = window.innerHeight * 0.38;

      navItems.forEach(([, id]) => {
        const section = document.getElementById(id);
        if (!section) return;

        const box = section.getBoundingClientRect();
        if (box.top <= marker && box.bottom >= marker) {
          current = id;
        }
      });

      return current;
    };

    const releaseAutoScroll = () => {
      autoScrollRef.current = false;
      autoScrollTargetRef.current = null;
      window.clearTimeout(autoScrollTimerRef.current);
      setActiveSection(getCurrentSection());
    };

    const cancelForManualScroll = (event) => {
      if (!autoScrollRef.current) return;

      const scrollKeys = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];
      if (event.type === "keydown" && !scrollKeys.includes(event.key)) return;

      releaseAutoScroll();
    };

    window.addEventListener("wheel", cancelForManualScroll, { passive: true });
    window.addEventListener("touchstart", cancelForManualScroll, { passive: true });
    window.addEventListener("keydown", cancelForManualScroll);

    return () => {
      window.removeEventListener("wheel", cancelForManualScroll);
      window.removeEventListener("touchstart", cancelForManualScroll);
      window.removeEventListener("keydown", cancelForManualScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        if (autoScrollRef.current) {
          const target = entries.find(
            (entry) => entry.target.id === autoScrollTargetRef.current && entry.isIntersecting,
          );

          if (target) {
            autoScrollRef.current = false;
            autoScrollTargetRef.current = null;
            window.clearTimeout(autoScrollTimerRef.current);
          }

          return;
        }

        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();

    const section = document.getElementById(id);
    if (!section) return;

    autoScrollRef.current = true;
    autoScrollTargetRef.current = id;
    window.clearTimeout(autoScrollTimerRef.current);
    setActiveSection(id);
    history.pushState(null, "", `#${id}`);
    section.scrollIntoView({ behavior: "smooth", block: "start" });

    autoScrollTimerRef.current = window.setTimeout(() => {
      autoScrollRef.current = false;
      autoScrollTargetRef.current = null;
    }, 1300);
  };

  return (
    <>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Threat Labs case study home">
          <span className="brandMark">
            <ShieldCheck size={19} />
          </span>
          <span>Threat Labs</span>
        </a>
        <nav className="navLinks" aria-label="Main navigation" ref={navRef}>
          <span className="navBubble" style={bubbleStyle} aria-hidden="true" />
          {navItems.map(([label, id]) => (
            <a
              className={activeSection === id ? "active" : ""}
              href={`#${id}`}
              key={id}
              onClick={(event) => handleNavClick(event, id)}
              aria-current={activeSection === id ? "page" : undefined}
              ref={(node) => {
                linkRefs.current[id] = node;
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="themeToggle"
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <main id="top">
        <Hero />
        <Story />
        <Research />
        <Process />
        <Outcome />
        <Authorship />
        <Reflection />
        <Evidence />
      </main>

      <footer className="footer">
        <p>Threat Labs final project presentation site for DESN 374 / AI+Design.</p>
        <a href="#top">
          Back to top <ArrowUpRight size={16} />
        </a>
      </footer>
    </>
  );
}

function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="heroCopy">
        <p className="eyebrow">DESN 374 / AI+Design final project</p>
        <h1 id="hero-title">Threat Labs</h1>
        <p className="heroLead">
          A cybersecurity education website that teaches everyday internet users safer online habits
          through clear explanations, topic pages, and interactive learning.
        </p>
        <p className="heroText">
          This site documents the making of Threat Labs as a case study, research archive, product
          highlight, portfolio presentation, and public reflection.
        </p>
        <div className="heroActions">
          <a className="button primary" href="https://threatlabs.vercel.app/" target="_blank" rel="noreferrer">
            <Globe2 size={18} />
            View live site
          </a>
          <a className="button secondary" href="https://github.com/TheMustyCow/Threatlabs" target="_blank" rel="noreferrer">
            <Github size={18} />
            View repository
          </a>
        </div>
      </div>

      <div className="heroVisual" aria-label="Screenshot of the Threat Labs homepage">
        <img src="/screenshots/threatLabsHome.png" alt="Threat Labs homepage screenshot" />
        <div className="heroStats">
          <Stat label="Format" value="Live Vercel site" />
          <Stat label="Backend" value="Not required" />
          <Stat label="Student" value="Thomas Weaver" />
        </div>
      </div>
    </section>
  );
}

function Story() {
  const levels = {
    kids: {
      title: "Kids",
      text: "Basic online safety ideas in simpler language.",
      detail: "This mode keeps the explanations short, direct, and easier for younger learners to understand.",
    },
    entry: {
      title: "Entry-level",
      text: "Practical habits and common warning signs.",
      detail: "This mode focuses on everyday safety habits, clear examples, and practical decisions users can make.",
    },
    enthusiast: {
      title: "Enthusiasts",
      text: "More detail, statistics, and harder challenges.",
      detail: "This mode adds deeper context, more advanced explanations, and stronger challenge material.",
    },
  };
  const [activeLevel, setActiveLevel] = useState("entry");

  return (
    <section className="section" id="story" aria-labelledby="story-title">
      <SectionIntro
        eyebrow="Project Story"
        title="Cybersecurity literacy for everyday internet users"
        text="Threat Labs is not the product itself. This is the final project presentation site explaining how Threat Labs was researched, designed, built, reviewed, and revised."
      />

      <div className="storyGrid">
        <FeatureCard
          title="What Threat Labs is"
          text="A live cybersecurity education website hosted on Vercel. It teaches topics like threats, phishing, network and data safety, passwords, two-factor authentication, and review."
        />
        <FeatureCard
          title="Why it matters"
          text="People use the internet for school, work, banking, shopping, and personal information. Basic cybersecurity habits can help prevent scams, stolen accounts, and exposed data."
        />
        <FeatureCard
          title="Who it is for"
          text="The primary audience is everyday internet users, but the skill-level toggle helps the same topics work for kids, entry-level users, and enthusiasts."
        />
      </div>

      <div className="audiencePanel">
        <div>
          <p className="eyebrow">Audience system</p>
          <h3>The skill-level toggle makes one site serve multiple learners.</h3>
          <p>
            Kids get simpler explanations, entry-level users get practical everyday guidance, and
            enthusiasts get deeper context and harder exercises. That change made the project feel
            more flexible and useful.
          </p>
        </div>
        <div className="levelStack">
          {Object.entries(levels).map(([key, level]) => (
            <LevelCard
              active={activeLevel === key}
              key={key}
              kind={key}
              onClick={() => setActiveLevel(key)}
              title={level.title}
              text={level.text}
            />
          ))}
          <div className="modePreview">
            <span>Selected mode</span>
            <strong>{levels[activeLevel].title}</strong>
            <p>{levels[activeLevel].detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section className="section panelBand" id="research" aria-labelledby="research-title">
      <SectionIntro
        eyebrow="Research Dashboard"
        title="Approach, sources, verification, and shifts"
        text="The research focused on cybersecurity topics that directly supported the learning goals of Threat Labs."
      />

      <div className="questionCard">
        <span>Inquiry question</span>
        <p>
          How can a website help everyday internet users learn basic cybersecurity habits so they
          can make safer choices online?
        </p>
      </div>

      <div className="dashboard">
        <InsightCard title="Research approach" value="Focused" text="I used sources that explained real risks in clear ways that could become lessons, examples, or interactive features." />
        <InsightCard title="Topics investigated" value="Cyber habits" text="Passwords, phishing, social engineering, AI risk, safe browsing, 2FA, privacy, and interaction design." />
        <InsightCard title="Verification" value="Trusted sources" text="CISA mattered most because it is a government cybersecurity source. Other sources supported specific decisions." />
        <InsightCard title="What changed" value="Audience" text="The skill-level toggle shifted the project from one general audience to multiple learning levels." />
      </div>

      <div className="sourceGrid">
        {sources.map((source) => (
          <article className="sourceCard" key={source.title}>
            <span>{source.tag}</span>
            <h3>{source.title}</h3>
            <p>{source.text}</p>
            <a href={source.link} target="_blank" rel="noreferrer">
              Open source <ExternalLink size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <SectionIntro
        eyebrow="Workflow and Iteration"
        title="The project developed through review, revision, and rejection"
        text="AI helped move the project faster, but the process still required decisions about what fit, what failed, and what needed to change."
      />

      <div className="timeline">
        {timeline.map((item, index) => (
          <article className="timelineItem" key={item.title}>
            <div className="timelineIndex">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="experimentGrid">
        <ExperimentCard
          title="Experiment 1: learning lab direction"
          outcome="Worked"
          text="I tested whether a cybersecurity education website could feel helpful, interactive, and visually interesting. ChatGPT helped brainstorm the structure, and Figma Make helped create an early draft."
          points={[
            "The cybersecurity learning lab direction worked.",
            "The Password Strength Arcade and phishing detector ideas gave the project clearer purpose.",
            "Some early ideas were too broad and needed more focus.",
          ]}
        />
        <ExperimentCard
          title="Experiment 2: Phaser game"
          outcome="Rejected"
          text="I tried adding a game section inside the website. It technically worked and showed interaction was possible without a backend, but it did not support the final direction."
          points={[
            "The game did not feel professional enough.",
            "It felt disconnected from the cybersecurity learning goals.",
            "The next direction would be a cybersecurity puzzle or challenge.",
          ]}
        />
      </div>
    </section>
  );
}

function Outcome() {
  return (
    <section className="section panelBand" id="outcome" aria-labelledby="outcome-title">
      <SectionIntro
        eyebrow="Final Product"
        title="Threat Labs is a real working website"
        text="The final product is a live Vercel-hosted cybersecurity learning site that currently does not require a backend."
      />

      <div className="productShowcase">
        <div className="productPreview">
          <div className="productImageFrame">
            <img src="/screenshots/phishing.png" alt="Threat Labs phishing detector page screenshot" />
          </div>
          <p>Phishing detector page from the working Threat Labs site.</p>
        </div>

        <div className="productDetails">
          <p className="eyebrow">Outcome</p>
          <h3>The strongest part is that it exists beyond the concept stage.</h3>
          <p>
            Users can visit the site, move between topics, and learn from the content directly. The
            site teaches cybersecurity fundamentals and is designed around interactive learning.
          </p>
          <div className="chips">
            {productPages.map((page) => (
              <span key={page}>{page}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="screenshotGrid">
        {screenshotSlots.map((slot) => (
          <ScreenshotSlot key={slot.title} {...slot} />
        ))}
      </div>
    </section>
  );
}

function Authorship() {
  return (
    <section className="section authorship" id="authorship" aria-labelledby="authorship-title">
      <div>
        <p className="eyebrow">Authorship and Synthesis</p>
        <h2 id="authorship-title">AI shaped the work, but I directed the decisions.</h2>
      </div>
      <div className="authorshipCard">
        <p>
          AI helped with ideas, design direction, structure, and React implementation of Threat
          Labs. I chose the topic, purpose, cybersecurity sections, and direction. I selected what
          to keep and rejected what did not fit.
        </p>
        <p>
          The Phaser game direction was rejected because it hurt the professionalism of the website.
          The final project is still mine because I directed the concept, reviewed outputs, made
          content decisions, and iterated toward my goals.
        </p>
      </div>
    </section>
  );
}

function Reflection() {
  const cards = [
    ["Click moment", "The project started to feel real when I iterated the Figma Make project through Codex and saw it become a working site."],
    ["Then vs. now", "The initial idea was close to the final project, but the execution became stronger, more structured, and more polished."],
    ["Growth", "I got better at designing and iterating with AI tools instead of only accepting the first generated result."],
    ["Challenge", "I struggled with designing something that would look good and professional to other people, not just to me."],
    ["Useful tools", "Codex helped with building, Vercel helped with deployment, React worked well, and the skill-level toggle made the project stronger."],
    ["Future improvement", "Add better linked sources and recommended reading so users can continue learning after each topic."],
  ];

  return (
    <section className="section" id="reflection" aria-labelledby="reflection-title">
      <SectionIntro
        eyebrow="Reflection"
        title="What changed through the process"
        text="The project helped me practice using AI as an iterative design and development partner."
      />
      <div className="reflectionGrid">
        {cards.map(([title, text]) => (
          <article className="reflectionCard" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Evidence() {
  return (
    <section className="section panelBand" id="evidence" aria-labelledby="evidence-title">
      <div className="evidencePanel">
        <div className="evidenceIntro">
          <p className="eyebrow">Evidence and Materials</p>
          <h2 id="evidence-title">What supports this case study</h2>
          <p>
            This final site uses the project interview, design direction, live product screenshots,
            and deployment proof to document how Threat Labs developed.
          </p>
        </div>

        <div className="evidenceList" aria-label="Included project evidence">
          {evidence.map(([title, text]) => (
            <article className="evidenceItem" key={title}>
              <span>Included</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="evidenceLinks" aria-label="Final project links">
          <h3>Final links</h3>
          <a href="https://threatlabs.vercel.app/" target="_blank" rel="noreferrer">
            Live Threat Labs site <ExternalLink size={15} />
          </a>
          <a href="https://github.com/TheMustyCow/Threatlabs" target="_blank" rel="noreferrer">
            GitHub repository <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text }) {
  return (
    <div className="sectionIntro">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function FeatureCard({ title, text }) {
  return (
    <article className="featureCard">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function LevelCard({ active, kind, onClick, title, text }) {
  return (
    <button className={`levelCard ${kind} ${active ? "active" : ""}`} onClick={onClick} type="button">
      <strong>{title}</strong>
      <span>{text}</span>
    </button>
  );
}

function InsightCard({ title, value, text }) {
  return (
    <article className="insightCard">
      <span>{title}</span>
      <strong>{value}</strong>
      <p>{text}</p>
    </article>
  );
}

function ExperimentCard({ title, outcome, text, points }) {
  return (
    <article className="experimentCard">
      <div className="experimentHeader">
        <h3>{title}</h3>
        <span>{outcome}</span>
      </div>
      <p>{text}</p>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

function ScreenshotSlot({ title, note, src }) {
  return (
    <article className="screenshotSlot">
      <div className="slotMedia">
        <img className="slotImage" src={src} alt={`${title} evidence`} />
      </div>
      <div className="slotDetails">
        <span>Product evidence</span>
        <h3>{title}</h3>
        <p>{note}</p>
      </div>
    </article>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;
