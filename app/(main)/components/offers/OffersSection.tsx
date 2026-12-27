// OffersSection.tsx
import type { ReactNode } from "react";
import Image from "next/image";
import styles from "./OffersSection.module.css";

export type OfferPlan = {
  id: string;
  badge?: string;
  name: string;
  speed: string;
  price: string;
  billingNote: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
};

type Feature = { title: string; description: string; icon: ReactNode };

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  width: 36,
  height: 36,
};

const GlobeIcon = (
  <svg {...iconProps}>
    <circle cx="24" cy="24" r="13" />
    <ellipse cx="24" cy="24" rx="6" ry="13" />
    <path d="M11 24h26M13 17h22M13 31h22" />
    <path d="M6 24a18 18 0 0 1 4-11M42 24a18 18 0 0 1-4 11" />
  </svg>
);

const RouterIcon = (
  <svg {...iconProps}>
    <rect x="6" y="30" width="36" height="10" rx="2" />
    <path d="M13 35h.01M19 35h.01M33 35h6M24 30v-5" />
    <path d="M17 21a10 10 0 0 1 14 0M12 16a17 17 0 0 1 24 0M22 26h4" />
  </svg>
);

const OFFER_FEATURES: Feature[] = [
  {
    title: "Zero Installation Fee",
    description:
      "Sign up for qualifying monthly or annual fiber plans and get complimentary setup across covered zones in Dhaka.",
    icon: RouterIcon,
  },
  {
    title: "BDIX & Low Latency",
    description:
      "Direct local peering for smooth 4K streaming, competitive gaming, and fast cloud backups without peak-hour congestion.",
    icon: GlobeIcon,
  },
];

const OFFERS: OfferPlan[] = [
  {
    id: "starter-fiber",
    badge: "New Connection",
    name: "Home Starter Fiber",
    speed: "40 Mbps",
    price: "৳800",
    billingNote: "/ month",
    description: "Ideal for everyday browsing, remote classes, and HD streaming for small households.",
    highlights: [
      "Free standard fiber installation",
      "Unmetered BDIX & local FTP access",
      "24/7 Dhaka NOC support",
    ],
    ctaLabel: "Claim Offer",
    ctaHref: "#contact",
  },
  {
    id: "gamer-pro",
    badge: "Most Popular",
    name: "Stream & Game Pro",
    speed: "80 Mbps",
    price: "৳1,250",
    billingNote: "/ month",
    description: "Built for multi-device homes, 4K OTT, creator uploads, and low-ping competitive play.",
    highlights: [
      "1st month 20% discount on advance pay",
      "Priority routing & IPv6 ready",
      "Free Wi-Fi router configuration",
    ],
    ctaLabel: "Get Started",
    ctaHref: "#contact",
    featured: true,
  },
  {
    id: "annual-bundle",
    badge: "Save Up to 2 Months",
    name: "Annual Value Pack",
    speed: "100 Mbps",
    price: "৳14,500",
    billingNote: "/ year",
    description: "Lock in your rate for 12 months with bundled savings and dedicated priority escalation.",
    highlights: [
      "Equivalent to ~৳1,208/month",
      "Free shifting once within coverage",
      "Complimentary quarterly line check",
    ],
    ctaLabel: "Book Annual Deal",
    ctaHref: "#contact",
  },
];

const AVATARS = [
  { src: "/img/user-1.png", alt: "Customer portrait" },
  { src: "/img/user-2.png", alt: "Customer portrait" },
  { src: "/img/user-3.png", alt: "Customer portrait" },
];

function HeroSection({ title, description }: { title: string; description: string }) {
  return (
    <div className={styles.hero}>
      <Image
        src="/img/bg-hero.jpg"
        alt="Special broadband offers background"
        fill
        className={styles.cover}
        priority
      />
      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{title}</h1>
        <p className={styles.heroDescription}>{description}</p>
      </div>
    </div>
  );
}

export default function OffersSection({
  offers = OFFERS,
  features = OFFER_FEATURES,
  mainImage = "/img/about-long.png",
  mainImageAlt = "Woman using a laptop and VR headset in a modern pod chair",
  insetImage = "/img/about-wide.jpg",
  insetImageAlt = "Woman relaxing on a sofa with a phone",
  avatars = AVATARS,
  years = 7,
  extraUsers = 65,
}: {
  offers?: OfferPlan[];
  features?: Feature[];
  mainImage?: string;
  mainImageAlt?: string;
  insetImage?: string;
  insetImageAlt?: string;
  avatars?: { src: string; alt: string }[];
  years?: number;
  extraUsers?: number;
}) {
  return (
    <section className={styles.section}>
      <HeroSection
        title="Offers & Deals"
        description="Save more on BTRC-licensed fiber broadband across Dhaka with seasonal discounts, free installation, and annual bundle perks."
      />

      {/* Offers Grid */}
      <div className={styles.offersWrapper}>
        <div className={styles.offersHeader}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.badge} />
            Limited-Time Packages
          </p>
          <h2 className={styles.sectionHeading}>
            Choose a{" "}
            <span className={styles.accent}>
              Plan
              <svg
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                className={styles.underline}
              >
                <path
                  fill="currentColor"
                  d="M0 4.6C0 3 6 2.2 12 1.8 45 .4 90 0 125 0c25 0 55 .6 75 2.2 0 .4-1 .7-2 .8-33 .4-63 1-90 1.7C70 6 40 7.4 12 8 5 8 0 6.8 0 4.6Z"
                />
              </svg>
            </span>{" "}
            That Fits Your Connection
          </h2>
        </div>

        <div className={styles.offersGrid}>
          {offers.map((offer) => (
            <article
              key={offer.id}
              className={`${styles.offerCard} ${offer.featured ? styles.offerFeatured : ""}`}
            >
              <div className={styles.offerTop}>
                {offer.badge && <span className={styles.offerBadge}>{offer.badge}</span>}
                <h3 className={styles.offerName}>{offer.name}</h3>
                <p className={styles.offerSpeed}>{offer.speed}</p>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.price}>{offer.price}</span>
                <span className={styles.billingNote}>{offer.billingNote}</span>
              </div>

              <p className={styles.offerDescription}>{offer.description}</p>

              <ul className={styles.offerHighlights}>
                {offer.highlights.map((item) => (
                  <li key={item} className={styles.offerHighlightItem}>
                    <span aria-hidden="true" className={styles.checkDot} />
                    {item}
                  </li>
                ))}
              </ul>

              <a href={offer.ctaHref} className={styles.offerCta}>
                {offer.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>

      {/* Matching Split-Composition Promo Block */}
      <div className={styles.container}>
        <div className={styles.media}>
          <div className={styles.accentBox} />

          <div className={styles.main}>
            <Image
              src={mainImage}
              alt={mainImageAlt}
              fill
              sizes="(min-width: 56rem) 22rem, 80vw"
              className={styles.cover}
              priority
            />
          </div>

          <div className={styles.inset}>
            <Image
              src={insetImage}
              alt={insetImageAlt}
              fill
              sizes="(min-width: 56rem) 14rem, 45vw"
              className={styles.cover}
            />
          </div>

          <div className={styles.experienceCard}>
            <span className={styles.expNumber}>{years}+</span>
            <span className={styles.expText}>Years of Trusted Network Excellence</span>
          </div>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.badge} />
            Why Switch With A1C
          </p>

          <h2 className={styles.title}>
            More Speed,{" "}
            <span className={styles.accent}>
              Zero
              <svg
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                className={styles.underline}
              >
                <path
                  fill="currentColor"
                  d="M0 4.6C0 3 6 2.2 12 1.8 45 .4 90 0 125 0c25 0 55 .6 75 2.2 0 .4-1 .7-2 .8-33 .4-63 1-90 1.7C70 6 40 7.4 12 8 5 8 0 6.8 0 4.6Z"
                />
              </svg>
            </span>{" "}
            Hidden Surprises
          </h2>

          <p className={styles.lead}>
            Every promotional package runs on our BTRC-approved fiber backbone with transparent billing and direct BDIX peering. Terms, ONU/router eligibility, and area coverage may vary by building.
          </p>

          <ul className={styles.features}>
            {features.map((f) => (
              <li key={f.title} className={styles.feature}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <div>
                  <h3 className={styles.featureTitle}>{f.title}</h3>
                  <p className={styles.featureText}>{f.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.social}>
            <span className={styles.pill}>Over 1 K + Happy Users</span>
            <div className={styles.avatars}>
              {avatars.map((a, i) => (
                <span key={a.src} className={styles.avatar} style={{ zIndex: avatars.length - i }}>
                  <Image src={a.src} alt={a.alt} fill sizes="40px" className={styles.cover} />
                </span>
              ))}
              <span className={`${styles.avatar} ${styles.more}`}>+{extraUsers}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}