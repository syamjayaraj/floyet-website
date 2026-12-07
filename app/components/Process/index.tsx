import { Badge, RevealTitle } from "../ui";
import "./styles.css";

const STEPS = [
  {
    title: "Listen on the floor",
    text: "We spend time where the work happens: front desks, classrooms, kitchens and temple offices.",
  },
  {
    title: "Design the workflow",
    text: "We map the daily routine first, then shape screens that fit it on a phone.",
  },
  {
    title: "Ship and iterate",
    text: "Small releases, real feedback and steady improvements every week.",
  },
  {
    title: "Support for the long run",
    text: "The same team that builds the product answers your calls and messages.",
  },
];

const Process = () => (
  <section className="fx-section fx-section--tint fx-process" aria-labelledby="process-heading">
    <div className="container">
      <header className="fx-head fx-head--split">
        <div>
          <div className="fx-reveal fx-fade">
            <Badge>How we work</Badge>
          </div>
          <RevealTitle id="process-heading" lines={["From planning", "to everyday use."]} />
        </div>
        <p className="fx-lead fx-reveal fx-fade">
          A simple, repeatable process that keeps every product grounded in the
          people who use it.
        </p>
      </header>
      <ol className="fx-steps reveal-stagger">
        {STEPS.map((s, i) => (
          <li key={s.title} className="fx-step reveal-child">
            <span className="fx-step-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
