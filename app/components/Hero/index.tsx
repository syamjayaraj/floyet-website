import Image from "next/image";
import { products } from "@/app/data/products";
import { ArrowButton, Badge, RevealTitle } from "../ui";
import "./styles.css";

const productHref = (id: string) =>
  products.find((product) => product.id === id)?.href ?? "/";

const HERO_LINKS = {
  gym: { href: productHref("gymtie"), product: "GymTie" },
  institute: { href: productHref("classtie"), product: "ClassTie" },
  restaurant: { href: productHref("youngmenu"), product: "YoungMenu" },
  temple: { href: productHref("devapatha"), product: "DevaPatha" },
  clinic: { href: productHref("curetie"), product: "CureTie" },
  service: { href: productHref("servtie"), product: "ServTie" },
  finance: { href: productHref("livonomi"), product: "Livonomi" },
  health: { href: "https://gymtie.com/gymtie-fit", product: "GymTie Fit" },
} as const;

type HeroLinkKey = keyof typeof HERO_LINKS;

const HeroLink = ({ id, children }: { id: HeroLinkKey; children: string }) => {
  const { href, product } = HERO_LINKS[id];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fx-hl"
      title={product}
      aria-label={`${children} — ${product}`}
    >
      {children}
    </a>
  );
};

const UNSPLASH = "https://images.unsplash.com/";
const SCENES = [
  {
    slot: "a",
    src: `${UNSPLASH}photo-1630065612426-e03d3fec7348?w=1400&q=80&fm=jpg&fit=crop&ar=4:3`,
    alt: "A man training on a machine at a gym",
    label: "Gyms · GymTie",
    href: HERO_LINKS.gym.href,
  },
  {
    slot: "b",
    src: `${UNSPLASH}photo-1509062522246-3755977927d7?w=900&q=80&fm=jpg&fit=crop&ar=16:10`,
    alt: "A teacher presenting to students in a classroom",
    label: "Institutes · ClassTie",
    href: HERO_LINKS.institute.href,
  },
  {
    slot: "c",
    src: `${UNSPLASH}photo-1765735049473-7cb6466e5b3f?w=700&q=80&fm=jpg&fit=crop&ar=1:1`,
    alt: "A chef working in a restaurant kitchen",
    label: "Restaurants · YoungMenu",
    href: HERO_LINKS.restaurant.href,
  },
  {
    slot: "d",
    src: `${UNSPLASH}photo-1641666017842-f94246ef2961?w=700&q=80&fm=jpg&fit=crop&ar=1:1`,
    alt: "Decorated elephants at a temple festival in Kerala",
    label: "Temples · DevaPatha",
    href: HERO_LINKS.temple.href,
  },
];

const Hero = () => {
  return (
    <section className="fx-hero" id="home">
      <div className="fx-hero-grid" aria-hidden="true" />
      <div className="container fx-hero-inner">
        <div className="fx-reveal fx-fade">
          <Badge>Floyet Labs &amp; Technologies</Badge>
        </div>
        <RevealTitle
          as="h1"
          className="fx-hero-title"
          lines={["Engineered in the lab.", "Proven in the real world."]}
        />
        <p className="fx-hero-sub fx-reveal fx-fade" style={{ transitionDelay: ".25s" }}>
          Everything to run your <HeroLink id="gym">gym</HeroLink>,{" "}
          <HeroLink id="institute">institute</HeroLink>,{" "}
          <HeroLink id="restaurant">restaurant</HeroLink>,{" "}
          <HeroLink id="temple">temple</HeroLink>,{" "}
          <HeroLink id="clinic">clinic</HeroLink> or{" "}
          <HeroLink id="service">service business</HeroLink>. Plus{" "}
          <HeroLink id="finance">finance</HeroLink> and{" "}
          <HeroLink id="health">health</HeroLink> tools for individuals.
        </p>
        <div className="fx-hero-cta fx-reveal fx-fade" style={{ transitionDelay: ".35s" }}>
          <ArrowButton href="/#contact">Talk to us</ArrowButton>
          <ArrowButton href="/#products" variant="light" arrow="down">
            Explore products
          </ArrowButton>
        </div>
      </div>

      <div className="container">
        <div className="fx-hero-stage fx-reveal fx-rise">
          <div className="fx-mosaic">
            {SCENES.map((scene) => (
              <figure key={scene.label} className={`fx-mosaic-tile fx-mosaic-tile--${scene.slot}`}>
                <Image src={scene.src} alt={scene.alt} fill priority={scene.slot === "a"} sizes="(max-width: 768px) 100vw, 50vw" />
                <figcaption>
                  <span className="fx-badge-dot" aria-hidden="true" />
                  <span>{scene.label}</span>
                  <i className="bi bi-arrow-up-right fx-mosaic-arrow" aria-hidden="true" />
                </figcaption>
                <a
                  href={scene.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fx-mosaic-link"
                  aria-label={scene.label}
                />
              </figure>
            ))}
          </div>
          <div className="fx-chip fx-chip--a">
            <i className="bi bi-lightning-charge" aria-hidden="true" /> 150+ gyms and businesses
          </div>
          <div className="fx-chip fx-chip--b">
            <i className="bi bi-people" aria-hidden="true" /> 1L+ end users
          </div>
          <div className="fx-chip fx-chip--c">
            <i className="bi bi-grid" aria-hidden="true" /> {products.length} product lines
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
