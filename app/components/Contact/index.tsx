import ContactForm from "../ContactForm";
import { Badge, RevealTitle } from "../ui";
import "./styles.css";

const CONTACT_INFO = [
  {
    icon: "bi-envelope",
    title: "Email",
    details: ["info@floyet.com"],
    link: "mailto:info@floyet.com",
  },
  {
    icon: "bi-telephone",
    title: "Phone",
    details: ["+91 9746742650"],
    link: "tel:+919746742650",
  },
  {
    icon: "bi-geo-alt",
    title: "Office",
    details: [
      "Door No: 2211, 2/1149/I 100, Hilite Business Park",
      "Olavanna, Kozhikode, Kerala 673014",
    ],
  },
];

const SOCIAL_LINKS = [
  { icon: "bi-linkedin", url: "https://www.linkedin.com/company/floyet", label: "LinkedIn" },
  { icon: "bi-facebook", url: "https://facebook.com/floyet.tech", label: "Facebook" },
  { icon: "bi-instagram", url: "https://www.instagram.com/floyet.tech", label: "Instagram" },
];

const Contact = () => (
  <section className="fx-section fx-contact" id="contact" aria-labelledby="contact-heading">
    <div className="container">
      <div className="fx-contact-grid">
        <div className="fx-contact-intro">
          <div className="fx-reveal fx-fade">
            <Badge>Get in touch</Badge>
          </div>
          <RevealTitle id="contact-heading" lines={["Talk to the", "Floyet team."]} />
          <p className="fx-lead fx-reveal fx-fade">
            Product questions, partnerships or support for any Floyet product.
            Send a message and we will reply with a clear next step.
          </p>

          <ul className="fx-contact-list reveal-stagger">
            {CONTACT_INFO.map((info) => (
              <li key={info.title} className="reveal-child">
                <span className="fx-contact-icon" aria-hidden="true">
                  <i className={`bi ${info.icon}`} />
                </span>
                <div>
                  <span className="fx-contact-label">{info.title}</span>
                  {info.details.map((d) =>
                    info.link ? (
                      <a key={d} href={info.link}>
                        {d}
                      </a>
                    ) : (
                      <p key={d}>{d}</p>
                    ),
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="fx-socials">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <i className={`bi ${s.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="fx-contact-card fx-reveal fx-rise">
          <h3>Send us a message</h3>
          <p>Share what you need and we will get back within one business day.</p>
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
