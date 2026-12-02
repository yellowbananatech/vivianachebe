import { FormEvent, useEffect, useState } from "react";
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

type InquiryTopicId =
  | "speaking-2027"
  | "partnerships"
  | "brand-growth"
  | "press-media"
  | "media-kit"
  | "essay-agency"
  | "essay-sustainable-growth"
  | "essay-human-judgment";

type InquiryContext = {
  topicId: InquiryTopicId;
  organisationEvent: string;
  message: string;
  sourcePage: string;
};

type ReaderContent = {
  eyebrow: string;
  category?: string;
  date?: string;
  title: string;
  body: string[];
  inquiryContext?: InquiryContext;
};

const inquiryTopicOptions: { id: InquiryTopicId; label: string }[] = [
  { id: "speaking-2027", label: "2027 speaking" },
  { id: "partnerships", label: "Partnerships & advisory" },
  { id: "brand-growth", label: "Brand & growth strategy" },
  { id: "press-media", label: "Press & media" },
  { id: "media-kit", label: "Media kit request" },
  { id: "essay-agency", label: "Essay topic: agency and conviction" },
  { id: "essay-sustainable-growth", label: "Essay topic: sustainable growth" },
  { id: "essay-human-judgment", label: "Essay topic: human judgment" },
];

const inquiryContexts: Record<InquiryTopicId, InquiryContext> = {
  "speaking-2027": {
    topicId: "speaking-2027",
    organisationEvent: "2027 speaking inquiry",
    message:
      "I would like to explore booking Vivian for a 2027 speaking engagement. Please share the event format, audience, location, date, and what success would look like.",
    sourcePage: "homepage_speaking",
  },
  partnerships: {
    topicId: "partnerships",
    organisationEvent: "Partnerships & advisory inquiry",
    message:
      "I would like to discuss a partnership or advisory opportunity with Vivian. Please share the idea, timeline, and what kind of strategic support you are looking for.",
    sourcePage: "footer_partnerships_advisory",
  },
  "brand-growth": {
    topicId: "brand-growth",
    organisationEvent: "Brand & growth strategy inquiry",
    message:
      "I would like support with brand direction, positioning, growth systems, or go-to-market strategy. Please share the current stage of the brand and the outcome you want to create.",
    sourcePage: "footer_brand_growth_strategy",
  },
  "press-media": {
    topicId: "press-media",
    organisationEvent: "Press & media inquiry",
    message:
      "I would like to request an interview, commentary, or press conversation with Vivian. Please share the outlet, deadline, topic, and format.",
    sourcePage: "footer_press_media",
  },
  "media-kit": {
    topicId: "media-kit",
    organisationEvent: "Media kit request",
    message:
      "I would like to request Vivian's media kit. Please share the publication, opportunity, deadline, and any specific materials needed.",
    sourcePage: "press_media_kit",
  },
  "essay-agency": {
    topicId: "essay-agency",
    organisationEvent: "Inquiry about agency and conviction",
    message:
      'I read "The discipline of deciding before the world agrees" and would like to explore this topic for a conversation, workshop, or collaboration.',
    sourcePage: "insight_agency_conviction",
  },
  "essay-sustainable-growth": {
    topicId: "essay-sustainable-growth",
    organisationEvent: "Inquiry about sustainable growth",
    message:
      'I read "Build the company your future self can still live inside" and would like to discuss sustainable growth, capacity, and leadership design.',
    sourcePage: "insight_sustainable_growth",
  },
  "essay-human-judgment": {
    topicId: "essay-human-judgment",
    organisationEvent: "Inquiry about human judgment and technology",
    message:
      'I read "Human judgment is still the strategy" and would like to discuss judgment, innovation, and technology strategy.',
    sourcePage: "insight_human_judgment",
  },
};

const defaultInquiryContext = inquiryContexts["speaking-2027"];

const ventures = [
  {
    number: "01",
    name: "Veevly",
    role: "Head of Brand & Product",
    description:
      "An energy-adaptive wellness app shaped through identity, a values-led product vision, and community growth mechanics.",
    problem: "Closes the gap between personal energy, daily intention, and sustainable well-being.",
    tag: "Product & lifestyle",
    url: "https://veevly.space",
  },
  {
    number: "02",
    name: "Wakapadi",
    role: "Brand & Growth Strategist",
    description:
      "Luxury travel, relocation, and a 2027 high-ticket growth roadmap across African and global experiences.",
    problem: "Makes premium mobility more trusted, connected, and culturally intelligent.",
    tag: "Travel & global mobility",
    url: "https://mywakapadi.com",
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
    url: "https://www.instagram.com/shop.organica/",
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
    url: "https://www.instagram.com/prunedhills/",
  },
];

const insights = [
  {
    category: "Leadership & Strategy",
    date: "08.14.26",
    title: "The discipline of deciding before the world agrees",
    excerpt:
      "Why the best strategic decisions often begin as a quiet commitment to a standard no one else can yet see.",
    body: [
      "There is a quiet interval before a decision becomes obvious to everyone else. In that interval, the work is not persuasion. It is practice. You hold the shape of the future before the room has language for it.",
      "The discipline is not stubbornness. It is the willingness to gather evidence, test your assumptions, and still protect the original signal from being diluted by every passing opinion. Great strategy often begins as a standard: this is what we will build, this is who it must serve, this is what we will refuse.",
      "When the world finally agrees, the decision can look inevitable. It rarely was. It was made durable by repetition, by small operational choices, and by the courage to move before consensus arrived.",
    ],
    inquiryContext: inquiryContexts["essay-agency"],
  },
  {
    category: "Entrepreneurship & Business",
    date: "06.02.26",
    title: "Build the company your future self can still live inside",
    excerpt:
      "A case for designing growth around capacity, clarity, and the life you actually intend to keep.",
    body: [
      "Growth is not only a revenue question. It is an architecture question. What kind of life does the business require from the person building it, and can that life be sustained when the applause gets louder?",
      "The healthiest companies are designed with capacity in mind. They have rhythms, decision rights, and standards that do not depend on constant personal overextension. They make room for ambition without turning the founder into the emergency system.",
      "To build well is to ask earlier: what must be true for this company to grow without consuming the person it was meant to liberate? The answer is usually less glamorous than scale, but far more powerful: clarity, boundaries, and a system that can breathe.",
    ],
    inquiryContext: inquiryContexts["essay-sustainable-growth"],
  },
  {
    category: "Technology & Innovation",
    date: "03.19.26",
    title: "Human judgment is still the strategy",
    excerpt:
      "Technology can accelerate a system. It cannot decide which future is worth accelerating toward.",
    body: [
      "Technology is a multiplier, not a compass. It can compress time, widen access, and reveal patterns faster than our hands ever could. But speed is not the same as direction.",
      "The question leaders must keep asking is not simply what can be automated, but what should be protected. Taste, ethics, context, care, and consequence still live in human judgment. Without them, innovation becomes motion without meaning.",
      "The strongest technology strategies do not remove people from the center. They give people better leverage for the decisions only people can make: what matters, who is served, and what future is worth building.",
    ],
    inquiryContext: inquiryContexts["essay-human-judgment"],
  },
];

const journalNotes = [
  {
    title: "A quiet morning in Kigali",
    eyebrow: "Journal 01",
    body: [
      "Kigali mornings have a way of arriving without force. The light moves gently over the hills, the city gathers itself, and the day begins with a kind of composed permission.",
      "Some mornings are for ambition. Others are for listening to the life that holds the ambition. Coffee, stillness, a short walk, a small list, and the reminder that pace is also a strategy.",
    ],
  },
  {
    title: "The ambition to be well",
    eyebrow: "Journal 02",
    body: [
      "Well-being is not a retreat from ambition. It is the condition that lets ambition mature. A body that is ignored eventually becomes part of the business model, and it always collects its debt.",
      "To be well is to build with enough self-respect to remain present for the life you are working so hard to shape.",
    ],
  },
  {
    title: "What travel teaches the strategist",
    eyebrow: "Journal 03",
    body: [
      "Travel sharpens the eye because it interrupts assumption. A different street, meal, language, or rhythm reminds the strategist that people do not live inside our frameworks.",
      "The best ideas often arrive when the mind is slightly displaced. You notice what is missing, what is possible, and what your own environment had taught you to stop seeing.",
    ],
  },
];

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
  initialContext: InquiryContext;
};

function InquiryDrawer({ open, onClose, initialContext }: InquiryProps) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<InquiryTopicId>(initialContext.topicId);
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organisationEvent, setOrganisationEvent] = useState(initialContext.organisationEvent);
  const [message, setMessage] = useState(initialContext.message);

  useEffect(() => {
    if (!open) {
      return;
    }

    setSent(false);
    setSubmitting(false);
    setErrorMessage("");
    setSelectedTopic(initialContext.topicId);
    setFullName("");
    setWorkEmail("");
    setOrganisationEvent(initialContext.organisationEvent);
    setMessage(initialContext.message);
  }, [initialContext, open]);

  function updateTopic(topicId: InquiryTopicId) {
    const nextContext = inquiryContexts[topicId];

    setSelectedTopic(topicId);
    setOrganisationEvent(nextContext.organisationEvent);
    setMessage(nextContext.message);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const trimmedFullName = fullName.trim();
    const trimmedWorkEmail = workEmail.trim();
    const topicLabel =
      inquiryTopicOptions.find((topic) => topic.id === selectedTopic)?.label ?? "General inquiry";
    const trimmedOrganisationEvent = organisationEvent.trim();
    const trimmedMessage = message.trim();

    if (!trimmedFullName || !trimmedWorkEmail || !trimmedOrganisationEvent || !trimmedMessage) {
      setErrorMessage("Please complete each field before sending.");
      return;
    }

    if (!isValidEmail(trimmedWorkEmail)) {
      setErrorMessage("Please enter a valid work email.");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("inquiries").insert({
      full_name: trimmedFullName,
      work_email: trimmedWorkEmail,
      organisation_event: `${topicLabel} — ${trimmedOrganisationEvent}`,
      message: `Topic: ${topicLabel}\n\n${trimmedMessage}`,
      source_page: inquiryContexts[selectedTopic].sourcePage,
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
                Inquiry topic
                <select
                  name="topic"
                  value={selectedTopic}
                  onChange={(event) => updateTopic(event.target.value as InquiryTopicId)}
                  disabled={submitting}
                >
                  {inquiryTopicOptions.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Your name
                <input
                  required
                  name="name"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  disabled={submitting}
                />
              </label>
              <label>
                Work email
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="name@organisation.com"
                  value={workEmail}
                  onChange={(event) => setWorkEmail(event.target.value)}
                  disabled={submitting}
                />
              </label>
              <label>
                Organisation & event
                <input
                  required
                  name="event"
                  placeholder="Event name, city, and date"
                  value={organisationEvent}
                  onChange={(event) => setOrganisationEvent(event.target.value)}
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
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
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

type EditorialDrawerProps = {
  content: ReaderContent | null;
  onClose: () => void;
  onInquire: (context: InquiryContext) => void;
};

function EditorialDrawer({ content, onClose, onInquire }: EditorialDrawerProps) {
  const open = Boolean(content);

  return (
    <>
      <button
        className={`drawer-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-label="Close reader"
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`editorial-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        aria-labelledby={content ? "editorial-drawer-title" : undefined}
      >
        {content ? (
          <>
            <div className="drawer-top">
              <span className="eyebrow">{content.eyebrow}</span>
              <button className="close-button" onClick={onClose} aria-label="Close reader">
                ×
              </button>
            </div>
            <article className="reader-content">
              {content.category && content.date ? (
                <div className="insight-meta reader-meta">
                  <span>{content.category}</span>
                  <span>{content.date}</span>
                </div>
              ) : null}
              <h2 id="editorial-drawer-title">{content.title}</h2>
              {content.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {content.inquiryContext ? (
                <button
                  className="button button-dark reader-cta"
                  onClick={() => onInquire(content.inquiryContext!)}
                >
                  Inquire about this topic <Arrow />
                </button>
              ) : null}
            </article>
          </>
        ) : null}
      </aside>
    </>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [readerContent, setReaderContent] = useState<ReaderContent | null>(null);
  const [inquiryContext, setInquiryContext] = useState<InquiryContext>(defaultInquiryContext);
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

  function openInquiry(context: InquiryContext) {
    setInquiryContext(context);
    setReaderContent(null);
    setDrawerOpen(true);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
            <p className="eyebrow">Vivian O. Achebe (Veev) • Kigali, Rwanda</p>
            <h1>
              Onye kwe,
              <br />
              chi ya ekwe.
            </h1>
            <p className="hero-translation">When you decide, your destiny aligns.</p>
            <p className="hero-intro">
              Vivian Achebe is a brand & growth strategist, product engineer, and entrepreneur
              building Veevly, Wakapadi, Organica Beauty, and Pruned Hills Realty. Her work is an
              invitation to choose your direction—and build from conviction.
            </p>
            <div className="hero-actions">
              <button
                className="button button-dark"
                onClick={() => openInquiry(inquiryContexts["speaking-2027"])}
              >
                Book Veev for 2027 <Arrow />
                <br />
              </button>
              <a className="text-link" href="#about" onClick={closeMenu}>
                Enter the world of Veev <Arrow />
              </a>
            </div>
            <div className="hero-footnote">
              <span>01</span>
              <p>Brand & Growth Strategist · Product Engineer · Entrepreneur</p>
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
              Across Veevly, Wakapadi, Organica Beauty, and Pruned Hills Realty, Vivian O. Achebe
              builds brands that are useful, specific, and ready to endure.
            </p>
          </div>
          <div className="venture-list">
            {ventures.map((venture) => (
              <a
                className="venture-card"
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${venture.name}`}
                key={venture.name}
              >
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
                <span className="venture-card-arrow" aria-hidden="true">
                  <Arrow />
                </span>
              </a>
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
                <button
                  className="text-link"
                  onClick={() =>
                    setReaderContent({
                      eyebrow: "Perspective",
                      category: insight.category,
                      date: insight.date,
                      title: insight.title,
                      body: insight.body,
                      inquiryContext: insight.inquiryContext,
                    })
                  }
                >
                  Read the perspective <Arrow />
                </button>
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
                Vivian O. Achebe (Veev) brings warm authority, practical frameworks, and a
                builder&apos;s perspective to 2027 speaking engagements on agency, growth,
                leadership, and the future.
              </p>
              <button
                className="button button-light"
                onClick={() => openInquiry(inquiryContexts["speaking-2027"])}
              >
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
              {journalNotes.map((note) => (
                <button
                  type="button"
                  key={note.title}
                  onClick={() =>
                    setReaderContent({
                      eyebrow: note.eyebrow,
                      title: note.title,
                      body: note.body,
                    })
                  }
                >
                  {note.title} <span>{note.eyebrow}</span>
                </button>
              ))}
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
              Brand direction, growth systems, product thinking, and advisory from Vivian Achebe
              for ideas ready to become institutions.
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
                Vivian O. Achebe is available for select interviews and commentary on
                entrepreneurship, African innovation, brand building, intentional leadership, and
                modern ambition.
              </p>
              <button
                className="text-link"
                onClick={() => openInquiry(inquiryContexts["media-kit"])}
              >
                Request the media kit <Arrow />
              </button>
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
            <button onClick={() => openInquiry(inquiryContexts["speaking-2027"])}>
              2027 speaking <Arrow />
            </button>
            <button onClick={() => openInquiry(inquiryContexts.partnerships)}>
              Partnerships & advisory <Arrow />
            </button>
            <button onClick={() => openInquiry(inquiryContexts["brand-growth"])}>
              Brand & growth strategy <Arrow />
            </button>
            <button onClick={() => openInquiry(inquiryContexts["press-media"])}>
              Press & media <Arrow />
            </button>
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

      <EditorialDrawer
        content={readerContent}
        onClose={() => setReaderContent(null)}
        onInquire={openInquiry}
      />
      <InquiryDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialContext={inquiryContext}
      />
    </div>
  );
}
