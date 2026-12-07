import Image from "next/image";
import { Badge, RevealTitle } from "../ui";
import "./styles.css";

const PILLARS = [
  {
    icon: "bi-bullseye",
    title: "Focused scope",
    text: "Each product solves one real workflow end to end, not a little of everything.",
  },
  {
    icon: "bi-hand-index-thumb",
    title: "Practical UX",
    text: "Designed with owners, staff and members who use it daily on their phones.",
  },
  {
    icon: "bi-shield-check",
    title: "Reliable operations",
    text: "Billing, attendance and records that keep running when the business is busy.",
  },
  {
    icon: "bi-whatsapp",
    title: "Built for India",
    text: "WhatsApp-first communication, UPI-ready payments and local support.",
  },
];

const Approach = () => (
  <section className="fx-section fx-approach" aria-labelledby="approach-heading">
    <div className="container">
      <header className="fx-head fx-head--center">
        <div className="fx-reveal fx-fade">
          <Badge>Our approach</Badge>
        </div>
        <RevealTitle
          id="approach-heading"
          lines={["One studio, many workflows,", "one engineering standard."]}
        />
        <p className="fx-lead fx-reveal fx-fade">
          Floyet designs, builds and operates its own products, so every line of
          code is written by the people who answer the support calls.
        </p>
      </header>

      <div className="fx-approach-grid">
        <div className="fx-approach-cards reveal-stagger">
          {PILLARS.map((p, i) => (
            <article
              key={p.title}
              className={`fx-pillar reveal-child ${i === 0 ? "fx-pillar--feature" : ""}`}
            >
              <span className="fx-pillar-icon" aria-hidden="true">
                <i className={`bi ${p.icon}`} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
        <div className="fx-approach-shot fx-reveal fx-rise">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&fm=jpg&fit=crop&ar=1:1"
            alt="A small team working together on laptops around a table"
            fill
            sizes="(max-width: 992px) 100vw, 45vw"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Approach;
