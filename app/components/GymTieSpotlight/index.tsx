"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GYMTIE_FIT, GYMTIE_MANAGER } from "@/app/data/gymtie-brand";
import { ArrowButton, Badge, RevealTitle } from "../ui";
import "./styles.css";

const STEPS = [
  {
    title: "Run the gym from one dashboard",
    text: "Memberships, billing and attendance in GymTie Manager.",
    image: GYMTIE_MANAGER.image,
    label: GYMTIE_MANAGER.name,
  },
  {
    title: "Automate reminders on WhatsApp",
    text: "Renewals, receipts and follow-ups go out without anyone chasing them.",
    image: GYMTIE_MANAGER.image,
    label: GYMTIE_MANAGER.name,
  },
  {
    title: "Give members their own app",
    text: "GymTie Fit tracks workouts, check-ins and leaderboards.",
    image: GYMTIE_FIT.image,
    label: GYMTIE_FIT.name,
  },
  {
    title: "See what is actually working",
    text: "Revenue, retention and peak hours at a glance.",
    image: GYMTIE_FIT.image,
    label: GYMTIE_FIT.name,
  },
];

const IMAGES = [GYMTIE_MANAGER, GYMTIE_FIT];

const GymTieSpotlight = () => {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeImage = STEPS[active].image;

  return (
    <section className="fx-section fx-gymtie" id="gymtie" aria-labelledby="gymtie-heading">
      <div className="container">
        <header className="fx-head fx-head--center">
          <div className="fx-reveal fx-fade">
            <Badge>Flagship · GymTie</Badge>
          </div>
          <RevealTitle id="gymtie-heading" lines={["Practical results for", "real gyms across India."]} />
        </header>

        <div className="fx-story">
          <div className="fx-story-media">
            <div className="fx-story-frame">
              {IMAGES.map((img) => (
                <Image
                  key={img.id}
                  src={img.image}
                  alt={`${img.name} app screens`}
                  width={1100}
                  height={600}
                  className={`fx-story-img ${activeImage === img.image ? "is-active" : ""}`}
                  sizes="(max-width: 992px) 100vw, 50vw"
                />
              ))}
              <span className="fx-story-label">
                <span className="fx-badge-dot" aria-hidden="true" />
                {STEPS[active].label}
              </span>
            </div>
          </div>

          <ol className="fx-story-steps">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                data-index={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={i === active ? "is-active" : ""}
              >
                <span className="fx-story-num">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
            <li className="fx-story-cta">
              <ArrowButton href="https://gymtie.com">Explore GymTie</ArrowButton>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default GymTieSpotlight;
