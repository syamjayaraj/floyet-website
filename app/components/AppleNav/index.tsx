"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isBetaProduct, products } from "@/app/data/products";
import "./styles.css";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Help", href: "/help" },
];

const AppleNav = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav className={`fx-nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Main">
        <div className="fx-nav-inner">
          <Link href="/" className="fx-nav-logo" aria-label="Floyet home">
            <span className="fx-logo-mark">
              <Image src="/logo.png" alt="" width={20} height={20} priority />
            </span>
            Floyet
          </Link>

          <div className="fx-nav-links">
            <div
              className="fx-nav-drop"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                href="/products"
                className={`fx-nav-link ${isActive("/products") ? "is-active" : ""}`}
                aria-haspopup="true"
                aria-expanded={productsOpen}
                onFocus={() => setProductsOpen(true)}
              >
                Products <i className="bi bi-chevron-down" aria-hidden="true" />
              </Link>
              <div className={`fx-nav-panel ${productsOpen ? "is-open" : ""}`}>
                <div className="fx-nav-panel-grid">
                  {products.map((p) => (
                    <a
                      key={p.id}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fx-nav-product"
                      onBlur={(e) => {
                        if (!e.currentTarget.parentElement?.parentElement?.parentElement?.contains(e.relatedTarget as Node)) {
                          setProductsOpen(false);
                        }
                      }}
                    >
                      <Image src={p.logo} alt="" width={36} height={36} />
                      <span>
                        <strong>
                          {p.name}
                          {isBetaProduct(p.id) ? <em>Beta</em> : null}
                        </strong>
                        <small>{p.description}</small>
                      </span>
                    </a>
                  ))}
                </div>
                <Link href="/products" className="fx-nav-panel-all">
                  View all products <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`fx-nav-link ${isActive(l.href) ? "is-active" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="fx-nav-actions">
            <Link href="/faq" className="fx-nav-pill fx-nav-pill--light">
              FAQ
            </Link>
            <Link href="/contact" className="fx-nav-pill fx-nav-pill--dark">
              Contact us
            </Link>
          </div>

          <button
            type="button"
            className={`fx-nav-burger ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="fx-mobile-menu"
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div id="fx-mobile-menu" className={`fx-mobile ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="fx-mobile-inner">
          <span className="fx-mobile-label">Products</span>
          <div className="fx-mobile-products">
            {products.map((p) => (
              <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
                <Image src={p.logo} alt="" width={32} height={32} />
                <span>
                  {p.name}
                  {isBetaProduct(p.id) ? <em>Beta</em> : null}
                </span>
              </a>
            ))}
          </div>
          <span className="fx-mobile-label">Company</span>
          <div className="fx-mobile-links">
            {[{ label: "All products", href: "/products" }, ...LINKS, { label: "FAQ", href: "/faq" }].map((l) => (
              <Link key={l.href} href={l.href} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                {l.label}
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="fx-btn fx-btn--dark fx-mobile-cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <span>Contact us</span>
            <span className="fx-btn-icon" aria-hidden="true">
              <i className="bi bi-arrow-up-right" />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default AppleNav;
