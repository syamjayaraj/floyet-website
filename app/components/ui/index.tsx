import Link from "next/link";
import type { ReactNode } from "react";

export const Badge = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`fx-badge ${className}`}>
    <span className="fx-badge-dot" aria-hidden="true" />
    {children}
  </span>
);

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light";
  external?: boolean;
  arrow?: "up-right" | "right" | "down";
  className?: string;
};

export const ArrowButton = ({
  href,
  children,
  variant = "dark",
  external = false,
  arrow = "up-right",
  className = "",
}: ButtonProps) => {
  const classes = `fx-btn fx-btn--${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="fx-btn-icon" aria-hidden="true">
        <i className={`bi bi-arrow-${arrow}`} />
      </span>
    </>
  );
  if (external || href.startsWith("http")) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
};

/** Heading whose lines slide up from a mask when scrolled into view. */
export const RevealTitle = ({
  lines,
  as: Tag = "h2",
  id,
  className = "",
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}) => (
  <Tag id={id} className={`fx-title fx-reveal ${className}`}>
    {lines.map((line, i) => (
      <span className="fx-line" key={i}>
        <span style={{ transitionDelay: `${i * 0.09}s` }}>{line}</span>
      </span>
    ))}
  </Tag>
);
