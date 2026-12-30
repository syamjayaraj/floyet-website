import Image from "next/image";
import { isBetaProduct, products } from "@/app/data/products";
import AnimatedCounter from "../AnimatedCounter";
import { ArrowButton, Badge, RevealTitle } from "../ui";
import "./styles.css";

const STATS = [
  { value: "150+", label: "Gyms and businesses" },
  { value: "1L+", label: "End users reached" },
  { value: "6", label: "Product lines" },
  { value: "2025", label: "Registered LLP" },
];

const AboutTrust = () => (
  <section className="fx-section fx-about" aria-labelledby="about-trust-heading">
    <div className="container">
      <div className="fx-about-panel">
        <div className="fx-about-copy">
          <div className="fx-reveal fx-fade">
            <Badge className="fx-badge--dark">About Floyet</Badge>
          </div>
          <RevealTitle
            id="about-trust-heading"
            lines={["Product-led studio.", "Built in Kerala."]}
          />
          <p className="fx-about-text fx-reveal fx-fade">
            Floyet Labs &amp; Technologies LLP builds and runs focused digital
            products for fitness, education, healthcare, service businesses,
            food, temples, personal finance and retail. We put practical workflows, clear UX and reliable
            operations ahead of feature lists.
          </p>
          <div className="fx-about-pills fx-reveal fx-fade" aria-label="Floyet products">
            {products.map((p) => (
              <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer">
                <Image src={p.logo} alt="" width={18} height={18} />
                {p.name}
                {isBetaProduct(p.id) ? <em>Beta</em> : null}
              </a>
            ))}
          </div>
          <div className="fx-reveal fx-fade">
            <ArrowButton href="/about" variant="light">
              Meet the team
            </ArrowButton>
          </div>
        </div>
        <dl className="fx-stats reveal-stagger">
          {STATS.map((s) => (
            <div key={s.label} className="fx-stat reveal-child">
              <dt>{s.label}</dt>
              <dd>
                <AnimatedCounter value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default AboutTrust;
