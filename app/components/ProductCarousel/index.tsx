"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { isBetaProduct, products } from "@/app/data/products";
import { ArrowButton, Badge, RevealTitle } from "../ui";
import "./styles.css";

const ProductCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        Array.from(track.children).forEach((child, i) => {
          const el = child as HTMLElement;
          const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        setActive(best);
      });
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className="fx-section fx-section--tint fx-products"
      id="products"
      aria-labelledby="products-heading"
    >
      <div className="container">
        <header className="fx-head fx-head--split">
          <div>
            <div className="fx-reveal fx-fade">
              <Badge>Product lines</Badge>
            </div>
            <RevealTitle id="products-heading" lines={["Focused products,", "real workflows."]} />
          </div>
          <p className="fx-lead fx-reveal fx-fade">
            Every product works on its own, yet shares the same engineering,
            design system and support team.
          </p>
          <div className="fx-reveal fx-fade">
            <ArrowButton href="/products">All products</ArrowButton>
          </div>
        </header>
      </div>

      <div
        className="fx-carousel"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Floyet products"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollTo(active + 1);
          if (e.key === "ArrowLeft") scrollTo(active - 1);
        }}
      >
        {products.map((product, i) => (
          <article
            key={product.id}
            id={`product-${product.id}`}
            className={`fx-pcard ${i === active ? "is-active" : ""}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${products.length}: ${product.name}`}
            onClick={() => i !== active && scrollTo(i)}
          >
            <div className="fx-pcard-copy">
              <div className="fx-pcard-brand">
                <Image src={product.logo} alt="" width={36} height={36} />
                <span>{product.tagline}</span>
                {isBetaProduct(product.id) ? <em className="fx-beta">Beta</em> : null}
              </div>
              <h3>{product.name}</h3>
              <p>{product.description}.</p>
              {product.apps ? (
                <ul className="fx-pcard-apps" aria-label={`${product.name} apps`}>
                  {product.apps.map((app) => (
                    <li key={app.name}>
                      <Image src={app.logo} alt="" width={24} height={24} />
                      {app.name}
                    </li>
                  ))}
                </ul>
              ) : null}
              {product.note ? (
                <span className="fx-pcard-note">
                  <i className="bi bi-gift" aria-hidden="true" /> {product.note}
                </span>
              ) : null}
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="fx-pcard-link"
                tabIndex={i === active ? 0 : -1}
              >
                <span className="fx-pcard-link-icon" aria-hidden="true">
                  <i className="bi bi-arrow-up-right" />
                </span>
                Visit {product.name}
              </a>
            </div>
            <div className="fx-pcard-media">
              <Image
                src={product.media.showcase}
                alt=""
                aria-hidden="true"
                fill
                className="fx-pcard-media-bg"
                sizes="(max-width: 768px) 90vw, 600px"
              />
              <Image
                src={product.media.showcase}
                alt={`${product.name} screens`}
                fill
                className="fx-pcard-media-img"
                sizes="(max-width: 768px) 90vw, 600px"
              />
              <ul className="fx-pcard-tags">
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="container fx-carousel-controls">
        <div className="fx-dots" role="tablist" aria-label="Choose product">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={p.name}
              className={i === active ? "is-active" : ""}
              onClick={() => scrollTo(i)}
            />
          ))}
        </div>
        <div className="fx-arrows">
          <button
            type="button"
            aria-label="Previous product"
            onClick={() => scrollTo(active - 1)}
            disabled={active === 0}
          >
            <i className="bi bi-arrow-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next product"
            onClick={() => scrollTo(active + 1)}
            disabled={active === products.length - 1}
          >
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
