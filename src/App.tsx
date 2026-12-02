import { FormEvent, useState } from "react";
import { supabase } from "./lib/supabase";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Ventures", id: "ventures" },
  { label: "Insights", id: "insights" },
  { label: "Speaking", id: "speaking" },
  { label: "Lifestyle", id: "lifestyle" },
  { label: "Contact", id: "contact" },
];

const socialLinks = [
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/vivianachebe/",
    ariaLabel: "Visit Vivian Achebe on LinkedIn",
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/@therealveev",
    ariaLabel: "Visit Vivian Achebe on YouTube",
  },
  {
    platform: "Instagram",
    url: "https://www.instagram.com/therealveev",
    ariaLabel: "Visit Vivian Achebe on Instagram",
  },
  {
    platform: "X",
    url: "https://x.com/therealveev",
    ariaLabel: "Visit Vivian Achebe on X",
  },
  {
    platform: "Snapchat",
    url: "https://www.snapchat.com/@therealveev",
    ariaLabel: "Visit Vivian Achebe on Snapchat",
  },
  {
    platform: "TikTok",
    url: "https://www.tiktok.com/@therealveev",
    ariaLabel: "Visit Vivian Achebe on TikTok",
  },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email: string) {
  return emailPattern.test(email);
}

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="arrow-icon">
    <path d="M5 12h14M14 7l5 5-5 5" />
  </svg>
);

const MenuIcon = ({ open }: { open: boolean }) => (
  <span className={`menu-icon ${open ? "is-open" : ""}`} aria-hidden="true">
    <span />
    <span />
  </span>
);

type InquiryProps = {
  open: boolean;
  onClose: () => void;
};

function InquiryDrawer({ open, onClose }: InquiryProps) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("name") ?? "").trim();
    const workEmail = String(formData.get("email") ?? "").trim();
    const organisationEvent = String(formData.get("event") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!fullName || !workEmail || !organisationEvent || !message) {
      setErrorMessage("Please complete each field before sending.");
      return;
    }

    if (!isValidEmail(workEmail)) {
      setErrorMessage("Please enter a valid work email.");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("inquiries").insert({
      full_name: fullName,
      work_email: workEmail,
      organisation_event: organisationEvent,
      message,
      source_page: "homepage_speaking_drawer",
    });

    setSubmitting(false);

    if (error) {
      setErrorMessage("We could not send your inquiry just now. Please try again.");
      return;
    }

    setSent(true);
  }

  return (
    <>
      <button
        className={`drawer-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-label="Close speaking inquiry"
        tabIndex={open ? 0 : -1}
      />
      <aside className={`inquiry-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer-top">
          <span className="eyebrow">Speaking • 2027</span>
          <button className="close-button" onClick={onClose} aria-label="Close inquiry form">
            ×
          </button>
        </div>
        {sent ? (
          <div className="success-state">
            <span className="success-mark">va</span>
            <h2>Thank you for the invitation.</h2>
            <p>Your note has been received. Vivian&apos;s team will be in touch with next steps.</p>
            <button className="text-link" onClick={onClose}>
              Return to the site <Arrow />
            </button>
          </div>
        ) : (
          <>
            <h2>Bring a clear point of view to the room.</h2>
            <p className="drawer-intro">
              Share a little about your event, audience, and the conversation you want to create.
            </p>
            <form onSubmit={submit}>
              <label>
                Your name
                <input required name="name" placeholder="Full name" disabled={submitting} />
              </label>
              <label>
                Work email
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="name@organisation.com"
                  disabled={submitting}
                />
              </label>
              <label>
                Organisation & event
                <input
                  required
                  name="event"
                  placeholder="Event name, city, and date"
                  disabled={submitting}
                />
              </label>
              <label>
                Tell us about the room
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Audience, format, theme, and what success looks like..."
                  disabled={submitting}
                />
              </label>
              {errorMessage ? <p className="form-message error">{errorMessage}</p> : null}
              <button
                className="button button-dark drawer-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending inquiry..." : "Send speaking inquiry"} <Arrow />
              </button>
            </form>
          </>
        )}
      </aside>
    </>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "submitting" | "success" | "duplicate" | "error"
  >("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const newsletterSubmitting = newsletterStatus === "submitting";

  async function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = newsletterEmail.trim().toLowerCase();

    if (!email) {
      setNewsletterStatus("error");
      setNewsletterMessage("Please enter your email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setNewsletterStatus("error");
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }

    setNewsletterStatus("submitting");
    setNewsletterMessage("");

    const { error } = await supabase.from("newsletter_subscribers").insert({
      email,
      source: "homepage_newsletter",
    });

    if (error?.code === "23505") {
      setNewsletterStatus("duplicate");
      setNewsletterMessage("You're already on the list.");
      return;
    }

    if (error) {
      setNewsletterStatus("error");
      setNewsletterMessage("We could not subscribe you just now. Please try again.");
      return;
    }

    setNewsletterEmail("");
    setNewsletterStatus("success");
    setNewsletterMessage("You're subscribed.");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  const insights = [
    {
      category: "Leadership & Strategy",
      date: "08.14.26",
      title: "The discipline of deciding before the world agrees",
      excerpt:
        "Why the best strategic decisions often begin as a quiet commitment to a standard no one else can yet see.",
    },
    {
      category: "Entrepreneurship & Business",
      date: "06.02.26",
      title: "Build the company your future self can still live inside",
      excerpt:
        "A case for designing growth around capacity, clarity, and the life you actually intend to keep.",
    },
    {
      category: "Technology & Innovation",
      date: "03.19.26",
      title: "Human judgment is still the strategy",
      excerpt:
        "Technology can accelerate a system. It cannot decide which future is worth accelerating toward.",
    },
  ];

  const visibleInsights =
    activeFilter === "All"
      ? insights
      : insights.filter((insight) => insight.category === activeFilter);

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Primary navigation">
          <a
            className="brand-mark"
            href="#home"
            onClick={closeMenu}
            aria-label="Vivian Achebe, home"
          >
            <img src="/assets/va-ligature.png" alt="Vivian Achebe VA ligature logo" />
          </a>
          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                className={item.id === "home" ? "active" : ""}
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Vivian O. Achebe • Kigali, Rwanda</p>
            <h1>
              Onye kwe,
              <br />
              chi ya ekwe.
            </h1>
            <p className="hero-translation">When you decide, your destiny aligns.</p>
            <p className="hero-intro">
              I build ventures, shape brands, and create the systems that help meaningful ideas
              move. My work is an invitation to choose your direction—and build from conviction.
            </p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => setDrawerOpen(true)}>
                Book Veev for 2027 <Arrow />
                <br />
              </button>
              <a
                className="text-link"
                href="#about"
                onClick={closeMenu}
              >
                Enter the world of Veev <Arrow />
              </a>
            </div>
            <div className="hero-footnote">
              <span>01</span>
              <p>Entrepreneur · Brand & Growth Strategist · Engineer</p>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <img
                src="/assets/vivian-portrait.jpg"
                alt="Portrait of Vivian O. Achebe, Veev, entrepreneur, product engineer, and brand strategist based in Kigali"
              />
              <span className="portrait-caption">Veev, in her element</span>
            </div>
            <figcaption>
              <span>Based in Kigali</span>
              <span>Working globally</span>
            </figcaption>
          </figure>
        </section>

        <section className="philosophy section-pad" id="about">
          <div className="section-heading">
            <p className="eyebrow">The philosophy</p>
            <h2>A life directed from within.</h2>
          </div>
          <div className="philosophy-lead">
            <p>
              “Onye kwe, chi ya ekwe” is not simply a proverb. It is a practice: decide with
              intention, align your actions, and let conviction become momentum.
            </p>
          </div>
          <div className="pillar-grid">
            {[
              [
                "01",
                "Agency over drift",
                "Choose direction, standards, and pace—rather than waiting for permission, circumstance, or applause.",
              ],
              [
                "02",
                "Conviction before noise",
                "Build quiet, disciplined authority through execution and perspective, not performance.",
              ],
              [
                "03",
                "Systems with soul",
                "Pair engineering rigour and strategic growth with well-being, humanity, and sustainable ambition.",
              ],
            ].map(([number, title, copy]) => (
              <article className="pillar" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="about-strip">
            <p className="eyebrow">A multidisciplinary foundation</p>
            <div>
              <p>B.Eng. Chemical Engineering</p>
              <span>Project Management</span>
              <span>M.Sc. Information Management — in view</span>
            </div>
          </div>
        </section>

        <section className="ventures section-pad" id="ventures">
          <div className="section-heading row-heading">
            <div>
              <p className="eyebrow">Venture studio</p>
              <h2>Ideas, made tangible.</h2>
            </div>
            <p className="section-note">
              Across product, beauty, and modern African experiences, Veev builds brands that are
              useful, specific, and ready to endure.
            </p>
          </div>
          <div className="venture-list">
            {[
              {
                number: "01",
                name: "Veevly",
                role: "Head of Brand & Product",
                description:
                  "An energy-adaptive wellness app shaped through identity, a values-led product vision, and community growth mechanics.",
                problem:
                  "Closes the gap between personal energy, daily intention, and sustainable well-being.",
                tag: "Product & lifestyle",
              },
              {
                number: "02",
                name: "Wakapadi",
                role: "Brand & Growth Strategist",
                description:
                  "Luxury travel, relocation, and a 2027 high-ticket growth roadmap across African and global experiences.",
                problem:
                  "Makes premium mobility more trusted, connected, and culturally intelligent.",
                tag: "Travel & global mobility",
              },
              {
                number: "03",
                name: "Organica Beauty",
                role: "Brand Director",
                description:
                  "A sustainable natural personal care identity with quiet-luxury packaging and e-commerce optimization.",
                problem:
                  "Bridges effective natural care, elevated presentation, and a seamless digital path to purchase.",
                tag: "Beauty & wellness",
              },
              {
                number: "04",
                name: "Pruned Hills Realty",
                role: "Creative Director",
                description:
                  "Real estate asset management, short-lets and Airbnb operations, and property positioning across Abuja and Lagos, Nigeria.",
                problem:
                  "Solves fragmented asset maintenance, under-optimized rental performance, and stakeholder coordination gaps. Nominee, Outstanding Realtor of the Year 2020.",
                tag: "Real estate & hospitality",
              },
            ].map((venture) => (
              <article className="venture-card" key={venture.name}>
                <div className="venture-number">{venture.number}</div>
                <div>
                  <p className="eyebrow">{venture.tag}</p>
                  <h3>{venture.name}</h3>
                  <p className="venture-role">{venture.role}</p>
                </div>
                <div className="venture-detail">
                  <p>{venture.description}</p>
                  <small>
                    <strong>The problem</strong> {venture.problem}
                  </small>
                </div>
                <a href="#contact" aria-label={`Explore ${venture.name}`}>
                  <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="insights section-pad" id="insights">
          <div className="section-heading row-heading">
            <div>
              <p className="eyebrow">Notes from the field</p>
              <h2>Thinking in public.</h2>
            </div>
            <p className="section-note">
              Essays on building, leading, and living with more clarity than noise.
            </p>
          </div>
          <div
            className="filter-row pb-[11px] pt-[9px] pr-[9px] pl-[9px]"
            aria-label="Filter insights"
          >
            {[
              "All",
              "Leadership & Strategy",
              "Entrepreneurship & Business",
              "Technology & Innovation",
            ].map((filter) => (
              <button
                className={filter === activeFilter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
                key={filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="insight-grid">
            {visibleInsights.map((insight, index) => (
              <article
                className={`insight-card ${index === 0 && activeFilter === "All" ? "featured" : ""}`}
                key={insight.title}
              >
                <div className="insight-meta">
                  <span>{insight.category}</span>
                  <span>{insight.date}</span>
                </div>
                <h3>{insight.title}</h3>
                <p>{insight.excerpt}</p>
                <a className="text-link" href="#newsletter">
                  Read the perspective <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="speaking section-pad" id="speaking">
          <div className="speaking-top">
            <div>
              <p className="eyebrow light">Speaking • 2027</p>
              <h2>For rooms ready to think bigger—and build with intention.</h2>
            </div>
            <div className="speaking-intro">
              <p>
                Veev brings warm authority, practical frameworks, and a builder&apos;s perspective
                to conversations about agency, growth, leadership, and the future.
              </p>
              <button className="button button-light" onClick={() => setDrawerOpen(true)}>
                Start a speaking inquiry <Arrow />
              </button>
            </div>
          </div>
          <div className="topic-grid">
            {[
              [
                "The Architecture of Agency",
                "A keynote on self-authorship, intentional direction, and the decisions that change our trajectory.",
              ],
              [
                "Systems With Soul",
                "How leaders can build for performance without designing humanity, health, or meaning out of the system.",
              ],
              [
                "The Quiet Conviction Advantage",
                "A practical conversation on perspective, personal authority, and building before consensus arrives.",
              ],
            ].map(([title, copy], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <small>Keynote · Panel · Fireside</small>
              </article>
            ))}
          </div>
          <div className="proof-line">
            <span>Best for</span>
            <p>Leadership forums</p>
            <p>Founder communities</p>
            <p>Innovation summits</p>
            <p>Women in business</p>
          </div>
        </section>

        <section className="lifestyle section-pad" id="lifestyle">
          <div className="lifestyle-visual" aria-hidden="true">
            <div className="monogram-visual">
              <img src="/assets/va-monogram.png" alt="" />
            </div>
            <p>Living is part of the work.</p>
          </div>
          <div className="lifestyle-copy">
            <p className="eyebrow">The life around the work</p>
            <h2>Softness, curiosity, and a wider view.</h2>
            <p>
              Life in Kigali, notes from elsewhere, everyday rituals, beauty, wellness, and the
              evolving practice of creating a life that feels as good as it looks from the outside.
            </p>
            <div className="lifestyle-links">
              <a href="#contact">
                A quiet morning in Kigali <span>Journal 01</span>
              </a>
              <a href="#contact">
                The ambition to be well <span>Journal 02</span>
              </a>
              <a href="#contact">
                What travel teaches the strategist <span>Journal 03</span>
              </a>
            </div>
          </div>
        </section>

        <section className="portfolio section-pad" aria-labelledby="portfolio-heading">
          <div className="section-heading row-heading">
            <div>
              <p className="eyebrow">Selected portfolio</p>
              <h2 id="portfolio-heading">Strategy that moves.</h2>
            </div>
            <p className="section-note">
              Brand direction, growth systems, product thinking, and advisory for ideas ready to
              become institutions.
            </p>
          </div>
          <div className="portfolio-grid">
            <article>
              <span>Brand strategy</span>
              <h3>Positioning with precision</h3>
              <p>
                Turning what makes an idea distinctive into a point of view people can remember and
                choose.
              </p>
            </article>
            <article>
              <span>Growth systems</span>
              <h3>Momentum with structure</h3>
              <p>
                Building practical pathways from customer insight to sustainable, measurable growth.
              </p>
            </article>
            <article>
              <span>Advisory</span>
              <h3>A clear mind at the table</h3>
              <p>
                Supporting founders and leadership teams through consequential questions and next
                chapters.
              </p>
            </article>
          </div>
        </section>

        <section className="press section-pad" aria-labelledby="press-heading">
          <p className="eyebrow">Press & media</p>
          <div className="press-inner">
            <h2 id="press-heading">For conversations that deserve more depth.</h2>
            <div>
              <p>
                Available for select interviews and commentary on entrepreneurship, African
                innovation, brand building, intentional leadership, and modern ambition.
              </p>
              <a className="text-link" href="mailto:media@vivianachebe.com">
                Request the media kit <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="newsletter section-pad" aria-labelledby="newsletter-heading">
          <div>
            <p className="eyebrow">A considered note, occasionally</p>
            <h2 id="newsletter-heading">Ideas for building well—and living fully.</h2>
          </div>
          <div className="newsletter-form-wrap">
            <form onSubmit={submitNewsletter}>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                required
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value);
                  if (newsletterStatus !== "submitting") {
                    setNewsletterStatus("idle");
                    setNewsletterMessage("");
                  }
                }}
                disabled={newsletterSubmitting}
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                disabled={newsletterSubmitting}
                aria-busy={newsletterSubmitting}
              >
                {newsletterSubmitting ? "..." : <Arrow />}
              </button>
            </form>
            {newsletterMessage ? (
              <p
                className={`newsletter-message ${
                  newsletterStatus === "error" ? "error" : "success"
                }`}
                role={newsletterStatus === "error" ? "alert" : "status"}
              >
                {newsletterMessage}
              </p>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad" id="contact">
        <div className="footer-top">
          <div>
            <p className="eyebrow light">Let&apos;s make something meaningful</p>
            <h2>Start with a conversation.</h2>
          </div>
          <div className="contact-links">
            <button onClick={() => setDrawerOpen(true)}>
              2027 speaking <Arrow />
            </button>
            <a href="mailto:hello@vivianachebe.com">
              Partnerships & advisory <Arrow />
            </a>
            <a href="mailto:hello@vivianachebe.com">
              Brand & growth strategy <Arrow />
            </a>
            <a href="mailto:media@vivianachebe.com">
              Press & media <Arrow />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <img src="/assets/va-ligature.png" alt="Vivian Achebe VA ligature logo" />
          <div className="social-links" aria-label="Social media">
            {socialLinks.map((social) => (
              <a
                href={social.url}
                key={social.platform}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
              >
                {social.platform}
              </a>
            ))}
          </div>
          <p>@therealveev</p>
          <p>© 2026 Vivian O. Achebe</p>
        </div>
      </footer>

      <InquiryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
