// OffersSection.tsx
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, Headphones, ShieldCheck, Zap } from "lucide-react";
import { cloudinaryOptimized } from "@/lib/cloudinaryUrl";
import { isVideoUrl, videoSources } from "@/lib/media";
import { DEFAULT_OFFER_PAGE, type OfferDTO, type OfferIcon, type OfferPageContent } from "@/lib/offerContent";
import styles from "./OffersSection.module.css";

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

const FEATURE_ICONS: Record<OfferIcon, ReactNode> = {
  router: RouterIcon,
  globe: GlobeIcon,
  bolt: <Zap size={28} aria-hidden="true" />,
  gift: <Gift size={28} aria-hidden="true" />,
  support: <Headphones size={28} aria-hidden="true" />,
  shield: <ShieldCheck size={28} aria-hidden="true" />,
};

/** Fills its parent with either an image or a silent looping video. */
function Media({ url, alt, width, sizes }: { url: string; alt: string; width: number; sizes?: string }) {
  if (isVideoUrl(url)) {
    const { src, poster } = videoSources(url, width);
    return (
      <video key={src} src={src} poster={poster} aria-label={alt} autoPlay muted loop playsInline className={styles.video} />
    );
  }
  return <Image src={cloudinaryOptimized(url, width)} alt={alt} fill sizes={sizes} className={styles.cover} priority />;
}

function HeroSection({ title, description, image }: { title: string; description: string; image: string }) {
  return (
    <div className={styles.hero}>
      <Media url={image} alt="Special broadband offers background" width={1920} />
      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{title}</h1>
        <p className={styles.heroDescription}>{description}</p>
      </div>
    </div>
  );
}

function OfferCard({ offer }: { offer: OfferDTO }) {
  return (
    <article className={`${styles.offerCard} ${offer.isFeatured ? styles.offerFeatured : ""}`}>
      <div className={styles.offerTop}>
        {offer.badge && <span className={styles.offerBadge}>{offer.badge}</span>}
        <h3 className={styles.offerName}>{offer.name}</h3>
        {offer.speed && <p className={styles.offerSpeed}>{offer.speed}</p>}
      </div>

      {offer.price !== null && (
        <div className={styles.priceRow}>
          <span className={styles.price}>৳{offer.price.toLocaleString("en-US")}</span>
          {offer.billingNote && <span className={styles.billingNote}>{offer.billingNote}</span>}
        </div>
      )}

      {offer.description && <p className={styles.offerDescription}>{offer.description}</p>}

      <ul className={styles.offerHighlights}>
        {offer.highlights.map((h, i) => (
          <li key={i} className={styles.offerHighlightItem}>
            <span className={styles.checkDot} aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <Link href={offer.ctaHref} className={styles.offerCta}>
        {offer.ctaLabel}
      </Link>
    </article>
  );
}

export default function OffersSection({
  content = DEFAULT_OFFER_PAGE,
  offers = [],
}: {
  content?: OfferPageContent;
  offers?: OfferDTO[];
}) {
  return (
    <section className={styles.section}>
      <HeroSection title={content.heroTitle} description={content.heroDescription} image={content.heroImage} />

      {offers.length > 0 && (
        <div className={styles.offersWrapper}>
          <div className={styles.offersHeader}>
            <h2 className={styles.sectionHeading}>{content.cardsHeading}</h2>
          </div>
          <div className={styles.offersGrid}>
            {offers.map((o) => (
              <OfferCard key={o.id} offer={o} />
            ))}
          </div>
        </div>
      )}

      <div className={styles.container}>
        <div className={styles.media}>
          <div className={styles.accentBox} />

          <div className={styles.main}>
            <Media url={content.image} alt={content.imageAlt} width={1080} sizes="(min-width: 56rem) 26rem, 92vw" />
          </div>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.badge} />
            {content.eyebrow}
          </p>

          <h2 className={styles.title}>
            {content.titleStart}{" "}
            <span className={styles.accent}>
              {content.titleAccent}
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
            {content.titleEnd}
          </h2>

          <p className={styles.lead}>{content.lead}</p>

          <ul className={styles.features}>
            {content.features.map((f, i) => (
              <li key={i} className={styles.feature}>
                <span className={styles.featureIcon}>{FEATURE_ICONS[f.icon] ?? RouterIcon}</span>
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