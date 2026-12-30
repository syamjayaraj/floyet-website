import Image from "next/image";
import Link from "next/link";
import { isBetaProduct } from "@/app/data/products";
import "./styles.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Products",
      links: [
        {
          label: "GymTie",
          href: "https://gymtie.com",
          external: true,
        },
        {
          label: `ClassTie${isBetaProduct("classtie") ? " (Beta)" : ""}`,
          href: "https://classtie.com",
          external: true,
        },
        {
          label: `Livonomi${isBetaProduct("livonomi") ? " (Beta)" : ""}`,
          href: "https://livonomi.com",
          external: true,
        },
        {
          label: `YoungMenu${isBetaProduct("youngmenu") ? " (Beta)" : ""}`,
          href: "https://youngmenu.com",
          external: true,
        },
        {
          label: `DevaPatha${isBetaProduct("devapatha") ? " (Beta)" : ""}`,
          href: "https://devapatha.com",
          external: true,
        },
        {
          label: `ServTie${isBetaProduct("servtie") ? " (Beta)" : ""}`,
          href: "https://servtie.com",
          external: true,
        },
        {
          label: `CureTie${isBetaProduct("curetie") ? " (Beta)" : ""}`,
          href: "https://curetie.com",
          external: true,
        },
        { label: "Onebest", href: "https://onebest.in", external: true },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "/help" },
        { label: "Status", href: "/status" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: "bi-linkedin",
      url: "https://www.linkedin.com/company/floyet",
      label: "LinkedIn",
    },
    {
      icon: "bi-facebook",
      url: "https://facebook.com/floyet.tech",
      label: "Facebook",
    },
    {
      icon: "bi-instagram",
      url: "https://www.instagram.com/floyet.tech",
      label: "Instagram",
    },
    { icon: "bi-github", url: "https://github.com/codeariv", label: "GitHub" },
  ];

  return (
    <footer className="fx-footer">
      <div className="container">
        <div className="fx-footer-cta">
          <div>
            <span className="fx-footer-kicker">From planning to everyday use</span>
            <h2>Have a workflow that needs better software?</h2>
          </div>
          <Link href="/contact" className="fx-btn fx-btn--accent">
            <span>Start a conversation</span>
            <span className="fx-btn-icon" aria-hidden="true">
              <i className="bi bi-arrow-up-right" />
            </span>
          </Link>
        </div>

        <div className="fx-footer-grid">
          <div className="fx-footer-brand">
            <Link href="/" className="fx-footer-logo">
              <span className="fx-logo-mark fx-logo-mark--light">
                <Image src="/logo.png" alt="" width={20} height={20} />
              </span>
              Floyet
            </Link>
            <p>
              Floyet builds focused digital products across fitness, education,
              healthcare, service businesses, food, temples, finance, and retail.
            </p>
            <div className="fx-footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`bi ${social.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="fx-footer-title">{section.title}</h4>
              <ul className="fx-footer-links">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="fx-footer-bottom">
          <p>© {currentYear} Floyet Labs &amp; Technologies LLP. All rights reserved.</p>
          <p>Made in Kozhikode, Kerala</p>
        </div>
        <div className="fx-footer-word" aria-hidden="true">floyet</div>
      </div>
    </footer>
  );
};

export default Footer;
