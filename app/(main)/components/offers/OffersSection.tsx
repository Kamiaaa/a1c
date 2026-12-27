// OffersSection.tsx
import type { ReactNode } from "react";
import Image from "next/image";
import styles from "./OffersSection.module.css";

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
  features = OFFER_FEATURES,
  mainImage = "/img/about-long.png",
  mainImageAlt = "Woman using a laptop and VR headset in a modern pod chair",
}: {
  features?: Feature[];
  mainImage?: string;
  mainImageAlt?: string;
}) {
  return (
    <section className={styles.section}>
      <HeroSection
        title="Offers & Deals"
        description="Save more on BTRC-licensed fiber broadband across Dhaka with seasonal discounts, free installation, and annual bundle perks."
      />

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
        </div>
      </div>
    </section>
  );
}