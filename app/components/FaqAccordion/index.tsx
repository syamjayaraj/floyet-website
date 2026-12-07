"use client";

import { useId, useState } from "react";
import "./styles.css";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

const FaqAccordion = ({ items }: FaqAccordionProps) => {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-accordion reveal fade-in">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={faq.question} className={`faq-accordion-item ${isOpen ? "is-open" : ""}`}>
            <h3 className="faq-accordion-heading">
              <button
                id={buttonId}
                type="button"
                className="faq-accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-accordion-icon" aria-hidden="true">
                  <i className="bi bi-chevron-down" />
                </span>
              </button>
            </h3>
            {/* Panel stays mounted so its height can animate; inert hides it from focus and screen readers when closed */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-accordion-panel"
              inert={!isOpen}
            >
              <div className="faq-accordion-panel-inner">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccordion;
