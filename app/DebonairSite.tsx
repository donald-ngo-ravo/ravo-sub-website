"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ASSET = `${BASE_PATH}/debonair`;
const internalHref = (href: string) => `${BASE_PATH}${href}`;
const RESERVE_URL =
  "https://www.opentable.com/restref/client/?restref=1324618&lang=en-US&ot_source=Restaurant%20website";

export const SUBPAGE_SLUGS = [
  "menus",
  "events",
  "about-us",
  "contact-us",
  "influencers",
  "private-events",
  "join-our-team",
  "refund-policy",
  "privacy-policy",
  "cookie-policy",
  "terms-of-service",
  "contact-info",
] as const;

type Slug = (typeof SUBPAGE_SLUGS)[number];

const primaryNav = [
  ["About Us", "/about-us"],
  ["Contact Us", "/contact-us"],
  ["Influencers", "/influencers"],
  ["Private Events", "/private-events"],
] as const;

const footerNav = [
  ["About us", "/about-us"],
  ["Contact us", "/contact-us"],
  ["Join us", "/join-our-team"],
  ["Influencers", "/influencers"],
  ["Private Events", "/private-events"],
] as const;

const legalNav = [
  ["Refund policy", "/refund-policy"],
  ["Privacy policy", "/privacy-policy"],
  ["Cookie policy", "/cookie-policy"],
  ["Terms of service", "/terms-of-service"],
  ["Contact information", "/contact-info"],
] as const;

const featuredEvents = [
  {
    title: "Jazz N' Jokes Orlando - COMEDY SUPPER CLUB",
    image: `${ASSET}/event-jazz.jpg`,
    date: "July 17",
    time: "8.00 AM",
    price: "From $19.01",
    href: "https://www.eventbrite.com/e/jazz-n-jokes-orlando-comedy-supper-club-tickets-1645450469649",
  },
  {
    title: "Stargirl Live Dinner With Veuve Clicquot Champagne Tasting",
    image: `${ASSET}/event-veuve.jpg`,
    date: "July 22",
    time: "6.00 AM",
    price: "Free",
    href: "https://www.eventbrite.com/e/stargirl-live-dinner-with-veuve-clicquot-champagne-tasting-tickets-1977557578953",
  },
];

const weeklyEvents = [
  {
    day: "Thursday",
    date: 16,
    tag: "DJ",
    title: "Deep Paradise Wednesdays",
    image: `${ASSET}/weekly-deep-paradise.avif`,
  },
  {
    day: "Friday",
    date: 17,
    tag: "DJ",
    title: "Mystic Thursdays",
    image: `${ASSET}/weekly-thursday.avif`,
  },
  {
    day: "Saturday",
    date: 18,
    tag: "DJ",
    title: "Vanity Fridays",
    image: `${ASSET}/weekly-friday.avif`,
  },
  {
    day: "Sunday",
    date: 19,
    tag: "DJ",
    title: "Brunch in Tulum",
    image: `${ASSET}/weekly-brunch.avif`,
  },
];

function useNotice() {
  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showNotice(message: string) {
    setNotice(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(""), 4200);
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return { notice, showNotice };
}

function Header({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a href={internalHref("/")} aria-label="Debonair Orlando home">
        <img className="header-logo" src={`${ASSET}/logo.webp`} alt="DEBONAIR" />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={open ? "primary-nav open" : "primary-nav"}>
        {primaryNav.map(([label, href]) => (
          <a
            key={href}
            href={internalHref(href)}
            className={active === href.slice(1) ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Footer({ onMessage }: { onMessage: (message: string) => void }) {
  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    form.reset();
    onMessage("Thank you for joining the Debonair newsletter.");
  }

  return (
    <footer className="site-footer">
      <nav className="footer-nav" aria-label="Footer navigation">
        {footerNav.map(([label, href]) => (
          <a href={internalHref(href)} key={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="footer-main">
        <form className="newsletter" onSubmit={subscribe}>
          <label htmlFor="newsletter-email">Join our Newsletter</label>
          <div>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="Email Address"
              required
            />
            <button type="submit">Send</button>
          </div>
        </form>
        <div className="social-links" aria-label="Social media">
          <a
            href="https://www.facebook.com/profile.php?id=61550734356500"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            f
          </a>
          <a
            href="https://www.instagram.com/debonairsupperclub/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            ◎
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="legal-links">
          <span>© 2024, Debonair Supper Club</span>
          {legalNav.map(([label, href]) => (
            <a href={internalHref(href)} key={href}>
              {label}
            </a>
          ))}
        </div>
        <span>183 S Orange Ave, Orlando, FL 32801</span>
      </div>
    </footer>
  );
}

function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("debonair-cookie-consent") !== "accepted");
  }, []);

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Cookie notice">
      <p>
        By using our website, you agree to the use of cookies for a better
        browsing experience.
      </p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem("debonair-cookie-consent", "accepted");
          setVisible(false);
        }}
      >
        Agree
      </button>
    </aside>
  );
}

function Notice({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="notice" role="status">
      {message}
    </div>
  );
}

function SiteFrame({
  active,
  children,
}: {
  active?: string;
  children: (showNotice: (message: string) => void) => ReactNode;
}) {
  const { notice, showNotice } = useNotice();
  return (
    <>
      <Header active={active} />
      {children(showNotice)}
      <Footer onMessage={showNotice} />
      <CookieBanner />
      <Notice message={notice} />
    </>
  );
}

function LayeredArt({
  center,
  left,
  right,
  className = "",
}: {
  center: string;
  left?: string;
  right?: string;
  className?: string;
}) {
  return (
    <div className={`layered-art ${className}`} aria-hidden="true">
      <img src={center} alt="" />
      {left ? <img src={left} alt="" /> : null}
      {right ? <img src={right} alt="" /> : null}
    </div>
  );
}

function ParchmentLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className="parchment-button"
      href={external ? href : internalHref(href)}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function HomeHero() {
  const butterflies = [1, 2, 3, 4, 5, 7, 8];
  return (
    <section className="home-hero">
      <div className="hero-desktop-art" aria-hidden="true">
        <img src={`${ASSET}/hero-center.webp`} alt="" />
        <img src={`${ASSET}/hero-arch.webp`} alt="" />
        <img src={`${ASSET}/hero-left-bush.webp`} alt="" />
        <img src={`${ASSET}/hero-right-bush.webp`} alt="" />
        <img src={`${ASSET}/hero-left-lamp.webp`} alt="" />
        <img src={`${ASSET}/hero-right-lamp.webp`} alt="" />
        <img src={`${ASSET}/hero-left-branch.webp`} alt="" />
        <img src={`${ASSET}/hero-right-branch.webp`} alt="" />
      </div>
      <div className="hero-mobile-art" aria-hidden="true">
        <img src={`${ASSET}/mobile-center.webp`} alt="" />
        <img src={`${ASSET}/mobile-arch.webp`} alt="" />
        <img src={`${ASSET}/mobile-left-bottom.webp`} alt="" />
        <img src={`${ASSET}/mobile-right-bottom.webp`} alt="" />
      </div>
      {butterflies.map((number, index) => (
        <span
          key={number}
          className={`hero-butterfly butterfly-${index + 1} butterfly-flight-${(index % 3) + 1}`}
          aria-hidden="true"
        >
          <img
            className="butterfly-wings"
            src={`${ASSET}/butterfly-${number}.webp`}
            alt=""
          />
        </span>
      ))}
      <div className="hero-content">
        <ParchmentLink href={RESERVE_URL} external>
          Reserve Now
        </ParchmentLink>
      </div>
    </section>
  );
}

function HomeLogoBar() {
  return (
    <div className="home-logo-bar">
      <img className="home-logo" src={`${ASSET}/logo.webp`} alt="DEBONAIR" />
    </div>
  );
}

function HomeIntro() {
  return (
    <section className="home-intro">
      <h2>
        <span>Debonair Supper Club</span>
        <span>A Place For Celebrations</span>
      </h2>
      <p>
        Born out of a deep passion for bringing people together, celebrating
        artistry, and delivering unforgettable entertainment, all woven into an
        immersive dining experience.
      </p>
    </section>
  );
}

function GardenLinks() {
  return (
    <section className="garden-links">
      <LayeredArt
        center={`${ASSET}/garden-center.webp`}
        left={`${ASSET}/garden-left.webp`}
        right={`${ASSET}/garden-right.webp`}
      />
      <div className="garden-actions">
        <ParchmentLink href="/menus">Our Menus</ParchmentLink>
        <ParchmentLink href="/events">Upcoming Events</ParchmentLink>
      </div>
    </section>
  );
}

function FeaturedEvents() {
  const rail = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    rail.current?.scrollBy({ left: direction * 520, behavior: "smooth" });
  }

  return (
    <section className="featured-section">
      <div className="section-heading-row">
        <h2>Featured Events</h2>
        <a
          href="https://www.eventbrite.com/o/debonair-orlando-66533989423"
          target="_blank"
          rel="noreferrer"
        >
          See All Events <span>›</span>
        </a>
      </div>
      <div className="event-rail-wrap">
        <button
          className="carousel-arrow previous"
          type="button"
          aria-label="Previous events"
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <div className="event-rail" ref={rail}>
          {featuredEvents.map((event) => (
            <article className="featured-card" key={event.title}>
              <a href={event.href} target="_blank" rel="noreferrer">
                <img src={event.image} alt={event.title} />
              </a>
              <h3>{event.title}</h3>
              <p>
                {event.date} <span>•</span> {event.time} <span>+ 23 more</span>
              </p>
              <p>Orlando • Debonair Supper Club</p>
              <strong>{event.price}</strong>
            </article>
          ))}
        </div>
        <button
          className="carousel-arrow next"
          type="button"
          aria-label="Next events"
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}

function PrivateShowcase() {
  const butterflies = [2, 4, 5, 7, 8];

  return (
    <section className="private-showcase">
      <picture className="private-center-art" aria-hidden="true">
        <source
          media="(max-width: 700px)"
          srcSet={`${ASSET}/private-center-mobile.webp`}
        />
        <img src={`${ASSET}/private-center.webp`} alt="" />
      </picture>
      <picture className="private-left-art" aria-hidden="true">
        <source
          media="(max-width: 700px)"
          srcSet={`${ASSET}/private-left-mobile.webp`}
        />
        <img src={`${ASSET}/private-left.webp`} alt="" />
      </picture>
      <picture className="private-right-art" aria-hidden="true">
        <source
          media="(max-width: 700px)"
          srcSet={`${ASSET}/private-right-mobile.webp`}
        />
        <img src={`${ASSET}/private-right.webp`} alt="" />
      </picture>
      {butterflies.map((number, index) => (
        <span
          key={number}
          className={`private-butterfly private-butterfly-${index + 1} butterfly-flight-${(index % 3) + 1}`}
          aria-hidden="true"
        >
          <img
            className="butterfly-wings"
            src={`${ASSET}/butterfly-${number}.webp`}
            alt=""
          />
        </span>
      ))}
      <div className="private-copy">
        <h2>Private Events</h2>
        <ParchmentLink href="/private-events">Book an event with us</ParchmentLink>
      </div>
    </section>
  );
}

export function HomePage() {
  const { notice, showNotice } = useNotice();
  return (
    <>
      <main>
        <HomeLogoBar />
        <HomeHero />
        <HomeIntro />
        <GardenLinks />
        <FeaturedEvents />
        <PrivateShowcase />
      </main>
      <Footer onMessage={showNotice} />
      <CookieBanner />
      <Notice message={notice} />
    </>
  );
}

function PageTitle({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="page-title">
      <h1>{title}</h1>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}

function MenusPage() {
  const menus = [
    ["Cocktail Menu", "DebonairCocktailMenu.pdf"],
    ["Wine List", "Debonair-Wine-Menu.pdf"],
    ["Lunch", "Debonair-Lunch-Menu.pdf"],
    ["Dinner", "Debonair-Dinner-Menu.pdf"],
    ["Oasis", "Debonair-Oasis-Menu.pdf"],
    ["Dessert", "Debonair-Dessert-Menu.pdf"],
    ["Lounge Menu", "Debonair-Lounge-Menu.pdf"],
    ["Lounge Bottle Menu", "Debonair-Bottle-Service-Menu.pdf"],
    ["Hookah Menu", "Debonair-Hookah-Menu.pdf"],
  ];
  return (
    <main className="menus-page">
      <img className="page-logo" src={`${ASSET}/logo.webp`} alt="DEBONAIR" />
      <PageTitle title="Our Menus" intro="Select a menu below" />
      <div className="menu-grid">
        {menus.map(([label, file]) => (
          <a
            href={`https://www.debonairorlando.com/menus/${file}`}
            target="_blank"
            rel="noreferrer"
            key={label}
          >
            {label}
          </a>
        ))}
      </div>
    </main>
  );
}

function EventsPage() {
  const [offset, setOffset] = useState(0);
  return (
    <main className="events-page content-page">
      <div className="content-wrap events-wrap">
        <PageTitle title="Upcoming Events" />
        <div className="week-controls">
          <span>July</span>
          <div>
            <button type="button" onClick={() => setOffset((value) => value - 7)}>
              ◀ Previous Week
            </button>
            <span>|</span>
            <button type="button" onClick={() => setOffset((value) => value + 7)}>
              Next Week ▶
            </button>
          </div>
        </div>
        <div className="weekly-grid">
          {weeklyEvents.map((event) => (
            <article className="weekly-card" key={event.day}>
              <div className="weekly-date">
                <strong>{event.date + offset}</strong> <span>| {event.day}</span>
              </div>
              <img src={event.image} alt={event.title} />
              <span className="pill">{event.tag}</span>
              <h2>{event.title}</h2>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="about-page content-page">
      <section className="about-intro">
        <PageTitle title="Debonair Supper Club was conceived out of a deep passion for building community around immersive experiences and dining." />
        <p>
          Nestled in Downtown Orlando, the venue features an extensive collection
          of art, crafting both a cozy and captivating ambiance. The supper club
          combines imaginative and nostalgic elements, lending comfort to an
          elevated cuisine. Patrons can experience a fusion of dining and drinking
          with lounge-style bottle service, complemented by digital and live
          entertainment for a truly unforgettable evening.
        </p>
      </section>
      <section className="owner-section">
        <div>
          <p className="eyebrow">Owner and CEO</p>
          <h2>Ovais</h2>
          <p>
            Ovais Jalil, the Owner and CEO of Debonair Supper Club, embodies
            refined leadership and a dedication to enhancing experiences. A
            devoted father and Orlando resident, Ovais also fosters meaningful
            philanthropic connections and supports local and international
            artists. Debonair is the culmination of a lifelong dream and his love
            letter to Orlando.
          </p>
        </div>
        <img src={`${ASSET}/ovais.webp`} alt="Ovais Jalil" />
      </section>
    </main>
  );
}

function submitForm(
  event: FormEvent<HTMLFormElement>,
  onMessage: (message: string) => void,
  message: string,
) {
  event.preventDefault();
  event.currentTarget.reset();
  onMessage(message);
}

function ContactPage({ onMessage }: { onMessage: (message: string) => void }) {
  return (
    <main className="contact-page content-page botanical-page">
      <div className="content-wrap narrow-wrap">
        <PageTitle
          title="Contact Us"
          intro="We're here to listen, assist, and connect with you. Feel free to reach out at any time—your thoughts and inquiries are important to us."
        />
        <form
          className="debonair-form two-column"
          onSubmit={(event) =>
            submitForm(event, onMessage, "Thank you. Your message has been received.")
          }
        >
          <input aria-label="Name" name="name" placeholder="Name" required />
          <input
            aria-label="Email"
            name="email"
            type="email"
            placeholder="Email*"
            required
          />
          <input
            className="full"
            aria-label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Phone Number"
          />
          <select className="full" aria-label="Subject" name="subject" defaultValue="">
            <option value="" disabled>
              Select the Subject
            </option>
            <option>General</option>
            <option>Events</option>
            <option>Other</option>
          </select>
          <textarea
            className="full"
            aria-label="Comment"
            name="comment"
            placeholder="Comment"
            required
          />
          <button className="form-submit" type="submit">
            Submit
          </button>
        </form>
        <div className="callout">
          <p>Or call us today</p>
          <a href="tel:+16892677848">☎ +1 (689) 267-7848</a>
        </div>
        <div className="gold-panel">
          <h2>Host your Private Event</h2>
          <p>
            Let’s craft an event as unique as you—fill out the form to get started
            on your journey with us.
          </p>
          <a href={internalHref("/private-events")}>Reserve Your Date →</a>
        </div>
      </div>
      <iframe
        className="map-frame"
        title="Debonair Supper Club location"
        src="https://www.google.com/maps?q=183%20S%20Orange%20Ave%2C%20Orlando%2C%20FL%2032801&output=embed"
        loading="lazy"
      />
      <h2 className="address-heading">183 S Orange Ave, Orlando, FL 32801</h2>
    </main>
  );
}

function InfluencersPage({
  onMessage,
}: {
  onMessage: (message: string) => void;
}) {
  return (
    <main className="influencers-page content-page">
      <div className="content-wrap form-wrap">
        <PageTitle
          title="Collaborate With Us"
          intro="Debonair Orlando is seeking creative partners to share our unique supper club experience. If you're an influencer with a passion for sophisticated dining, entertainment, and luxury lifestyle, we would love to connect."
        />
        <form
          className="debonair-form two-column"
          onSubmit={(event) =>
            submitForm(
              event,
              onMessage,
              "Thank you for your interest in collaborating with Debonair.",
            )
          }
        >
          <label className="full">
            Name
            <input name="name" placeholder="Name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="Email" required />
          </label>
          <label>
            Social Media Handle (Instagram)
            <input name="handle" placeholder="@yourhandle" required />
          </label>
          <label className="full">
            Comment
            <textarea
              name="comment"
              placeholder="Tell us a little about yourself and your brand"
              required
            />
          </label>
          <button className="form-submit wide" type="submit">
            Submit ➤
          </button>
        </form>
      </div>
    </main>
  );
}

function PrivateEventsPage({
  onMessage,
}: {
  onMessage: (message: string) => void;
}) {
  return (
    <main className="private-events-page content-page botanical-page">
      <div className="content-wrap narrow-wrap">
        <PageTitle
          title="Private Events"
          intro="Elevate your private event to an extraordinary experience. Whether an intimate affair or a grand celebration, our team is here to bring your vision to life with precision and elegance."
        />
        <form
          className="debonair-form two-column labeled-form"
          onSubmit={(event) =>
            submitForm(
              event,
              onMessage,
              "Your private-event inquiry has been received.",
            )
          }
        >
          <label>
            First Name:
            <input name="firstName" placeholder="John" required />
          </label>
          <label>
            Last Name:
            <input name="lastName" placeholder="Doe" required />
          </label>
          <label className="full">
            Email:
            <input
              name="email"
              type="email"
              placeholder="johndoe@example.com"
              required
            />
          </label>
          <label className="full">
            Phone Number:
            <input name="phone" type="tel" placeholder="+1234567890" required />
          </label>
          <label className="full">
            Company:
            <input name="company" placeholder="Doe Enterprises" />
          </label>
          <label>
            Event Style:
            <select name="style">
              <option>On Premise</option>
              <option>Large Party</option>
            </select>
          </label>
          <label>
            Nature of this Event:
            <input name="nature" placeholder="Business Dinner" required />
          </label>
          <label>
            Event Date:
            <input name="date" type="date" required />
          </label>
          <label>
            Guest Count:
            <input name="guests" type="number" min="1" placeholder="150" required />
          </label>
          <label>
            Start Time:
            <input name="start" type="time" defaultValue="18:00" required />
          </label>
          <label>
            End Time:
            <input name="end" type="time" defaultValue="18:30" required />
          </label>
          <label className="full">
            Additional Information:
            <textarea
              name="details"
              placeholder="Any additional requests or information..."
            />
          </label>
          <label className="full">
            How did you hear about us?
            <select name="source" defaultValue="">
              <option value="" disabled>
                Select an option
              </option>
              <option>EventUp</option>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>Venues by Tripleseat</option>
              <option>Search Engine</option>
              <option>Email</option>
              <option>Other</option>
            </select>
          </label>
          <button className="form-submit" type="submit">
            Submit
          </button>
        </form>
      </div>
    </main>
  );
}

function JoinPage({ onMessage }: { onMessage: (message: string) => void }) {
  return (
    <main className="join-page content-page">
      <div className="content-wrap narrow-wrap">
        <PageTitle
          title="Join Us"
          intro="Embark on a rewarding career journey with Debonair Supper Club. To explore career opportunities please reach out to us below."
        />
        <form
          className="debonair-form two-column"
          onSubmit={(event) =>
            submitForm(event, onMessage, "Thank you for your interest in joining us.")
          }
        >
          <input aria-label="Name" name="name" placeholder="Name" required />
          <input
            aria-label="Email"
            name="email"
            type="email"
            placeholder="Email*"
            required
          />
          <input
            className="full"
            aria-label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Phone Number"
          />
          <textarea
            className="full"
            aria-label="Comment"
            name="comment"
            placeholder="Comment"
            required
          />
          <button className="form-submit" type="submit">
            Submit
          </button>
        </form>
      </div>
    </main>
  );
}

type Policy = {
  title: string;
  updated?: string;
  intro: string;
  sections: Array<[string, string]>;
  source: string;
};

const policies: Record<string, Policy> = {
  "refund-policy": {
    title: "Refund Policy",
    intro:
      "We offer a 30-day return policy for eligible items in their original condition, with tags, packaging, and proof of purchase.",
    source: "https://www.debonairorlando.com/refund-policy",
    sections: [
      [
        "Starting a return",
        "Contact hello@debonairorlando.com before sending an item to 183 S Orange Ave, Orlando, FL 32801. Unapproved returns cannot be accepted.",
      ],
      [
        "Damages and issues",
        "Inspect your order when it arrives and contact us immediately if it is defective, damaged, or incorrect.",
      ],
      [
        "Exceptions",
        "Perishable, custom, personal-care, hazardous, sale, and gift-card items may not be returnable.",
      ],
      [
        "Exchanges and refunds",
        "Approved refunds return to the original payment method after inspection. Processing time depends on your bank or card provider.",
      ],
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "Last updated April 28, 2025",
    intro:
      "This notice explains how Debonair Supper Club LLC collects, uses, stores, and shares personal information when you visit the website, contact us, attend events, or use related services.",
    source: "https://www.debonairorlando.com/privacy-policy",
    sections: [
      ["Information we collect", "Contact details, service inquiries, device and usage information, and limited data from public or marketing sources."],
      ["How information is used", "To provide services, respond to inquiries, improve the experience, prevent fraud, communicate updates, and comply with law."],
      ["Sharing", "Information may be shared with service providers, business partners, Google Maps services, or as part of a business transfer."],
      ["Cookies", "Cookies and similar technologies support site functions, analytics, personalization, and advertising."],
      ["Retention and security", "Information is retained only as needed and protected with reasonable administrative and technical safeguards."],
      ["Minors", "The services are not directed to children under 18."],
      ["Your rights", "Depending on your location, you may request access, correction, deletion, portability, or limits on certain processing."],
      ["Contact", "Privacy questions and requests may be sent to tychus@debonairorlando.com."],
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    updated: "Last updated June 07, 2025",
    intro:
      "This policy explains how Debonair Supper Club LLC uses cookies and similar technologies to recognize visitors and support the website.",
    source: "https://www.debonairorlando.com/cookie-policy",
    sections: [
      ["What cookies are", "Cookies are small data files placed on a computer or mobile device by the site owner or a third party."],
      ["Why we use them", "Essential cookies operate the website, while analytics and customization cookies help measure and improve the experience."],
      ["Your choices", "You can accept or reject nonessential cookies through the consent banner and your browser settings."],
      ["Analytics", "Google Analytics identifiers may be used to distinguish sessions and understand aggregated site usage."],
      ["Other tracking technologies", "Web beacons and similar tools may support measurement, email analytics, security, and advertising."],
      ["Updates", "The policy may be updated as technologies, laws, and operating practices change."],
      ["Contact", "Questions may be sent to tychus@debonairorlando.com or +1 (689) 267-7848."],
    ],
  },
  "terms-of-service": {
    title: "Terms of service",
    updated: "Last updated April 28, 2025",
    intro:
      "These terms govern access to Debonair Supper Club LLC's website and related services. By using the services, you agree to the applicable legal terms.",
    source: "https://www.debonairorlando.com/terms-of-service",
    sections: [
      ["Our services", "Users are responsible for following local laws and must be at least 18 years old."],
      ["Intellectual property", "Site content, marks, media, designs, and software are owned or licensed by Debonair and protected by law."],
      ["User responsibilities", "Users must provide accurate information and may not misuse, disrupt, scrape, reverse engineer, or exploit the services."],
      ["Third-party content", "External websites and providers have their own terms and policies."],
      ["Privacy", "Use of personal information is governed by the Privacy Policy."],
      ["Availability", "The services may change, be interrupted, or be discontinued without guarantee of continuous availability."],
      ["Governing law", "The terms are governed by Florida law and include dispute-resolution provisions."],
      ["SMS messaging", "Users who opt into texts may receive marketing communications and can reply STOP to opt out."],
      ["Contact", "Questions may be sent to tychus@debonairorlando.com or +1 (689) 267-7848."],
    ],
  },
};

function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <main className="policy-page content-page">
      <article className="policy-article">
        <PageTitle title={policy.title} intro={policy.updated} />
        <p className="policy-intro">{policy.intro}</p>
        {policy.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <a className="source-policy" href={policy.source} target="_blank" rel="noreferrer">
          Review the complete current policy ↗
        </a>
      </article>
    </main>
  );
}

function ContactInfoPage() {
  return (
    <main className="contact-info-page content-page">
      <article className="info-card">
        <PageTitle title="Contact Information" />
        <p><strong>Trade name:</strong> Debonair Supper Club - Orlando</p>
        <p><strong>Phone number:</strong> <a href="tel:+16892677848">+1 (689) 267-7848</a></p>
        <p><strong>Email:</strong> <a href="mailto:hello@debonairorlando.com">hello@debonairorlando.com</a></p>
        <p><strong>Physical address:</strong> 183 S Orange Ave, Orlando, FL 32801, United States</p>
      </article>
    </main>
  );
}

export function SubPage({ slug }: { slug: string }) {
  if (slug === "menus") {
    return (
      <>
        <MenusPage />
        <CookieBanner />
      </>
    );
  }

  return (
    <SiteFrame active={slug}>
      {(showNotice) => {
        if (slug === "events") return <EventsPage />;
        if (slug === "about-us") return <AboutPage />;
        if (slug === "contact-us") return <ContactPage onMessage={showNotice} />;
        if (slug === "influencers") return <InfluencersPage onMessage={showNotice} />;
        if (slug === "private-events") return <PrivateEventsPage onMessage={showNotice} />;
        if (slug === "join-our-team") return <JoinPage onMessage={showNotice} />;
        if (slug === "contact-info") return <ContactInfoPage />;
        if (policies[slug]) return <PolicyPage policy={policies[slug]} />;
        return null;
      }}
    </SiteFrame>
  );
}
