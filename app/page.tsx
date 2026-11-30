import { wedding, type Person } from "@/content/wedding";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";
import Nav from "@/components/Nav";

function Photo({ src, alt, tone, label }: { src: string; alt: string; tone: "rose" | "sage"; label: string }) {
  return (
    <div className="photo-frame">
      {src ? (
        <img src={src} alt={alt} />
      ) : (
        <div className={`placeholder ph-${tone}`} aria-hidden="true">{label}</div>
      )}
    </div>
  );
}

function Member({ person, tone }: { person: Person; tone: "rose" | "sage" }) {
  return (
    <div className="member">
      <div className={`avatar ph-${tone}`}>
        {person.photo ? <img src={person.photo} alt={person.name} /> : null}
      </div>
      <div>
        <p className="member-name">{person.name}</p>
        <p className="member-role">{person.role}</p>
      </div>
    </div>
  );
}

function TickerRun({ hidden = false }: { hidden?: boolean }) {
  const words = [...wedding.ticker, ...wedding.ticker];
  return (
    <div className="ticker-run" aria-hidden={hidden || undefined}>
      {words.map((word, i) => (
        <span className="ticker-item" key={i}>
          <span className={i % wedding.ticker.length === 0 ? "ticker-script" : ""}>{word}</span>
          <span className="dot ticker-dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const w = wedding;
  return (
    <main>
      <Nav />

      <header id="top" className="hero">
        <div className="hero-body">
          <p className="label hero-label hero-in" style={{ animationDelay: "0.1s" }}>Save the date</p>
          <h1 className="hero-names hero-in" style={{ animationDelay: "0.25s" }}>{w.couple.short}</h1>
          <p className="hero-full hero-in" style={{ animationDelay: "0.4s" }}>{w.couple.full}</p>
          <div className="hero-meta hero-in" style={{ animationDelay: "0.55s" }}>
            <time dateTime={w.date.iso}>{w.date.numeric}</time>
            <span className="dot" aria-hidden="true" />
            <span>{w.venue.city}</span>
          </div>
          <div className="hero-in" style={{ animationDelay: "0.7s" }}>
            <Countdown targetIso={w.date.countdownTarget} />
          </div>
        </div>
      </header>

      <div className="ticker" aria-label={w.ticker.join(" · ")}>
        <div className="ticker-track">
          <TickerRun />
          <TickerRun hidden />
        </div>
      </div>

      <div className="photo-row">
        {w.heroPhotos.map((p, i) => (
          <Reveal key={i} delay={i * 0.12} className="photo-cell">
            <Photo src={p.photo} alt={p.alt} tone={i % 2 ? "sage" : "rose"} label={`Photo ${i + 1}`} />
          </Reveal>
        ))}
      </div>

      <section id="story" className="section">
        <div className="story">
          <Reveal><h2 className="script-title">Our Story</h2></Reveal>
          <Reveal delay={0.1}><p className="body">{w.story.howWeMet}</p></Reveal>
          <Reveal delay={0.15}><div className="rule" aria-hidden="true" /></Reveal>
          <Reveal delay={0.2}>
            <h3 className="label" style={{ color: "var(--rose-text)" }}>The Proposal</h3>
          </Reveal>
          <Reveal delay={0.25}><p className="body">{w.story.proposal}</p></Reveal>
        </div>
      </section>

      <section id="schedule" className="section schedule-wrap">
        <div className="schedule">
          <Reveal className="schedule-head">
            <h2 className="script-title">The Schedule</h2>
            <p className="label">{w.date.long}</p>
          </Reveal>
          <div>
            {w.schedule.map((e, i) => (
              <Reveal className="event" key={e.title} delay={i * 0.1}>
                <p className="event-time">{e.time}</p>
                <div className="event-body">
                  <h3 className="event-title">{e.title}</h3>
                  <p className="event-detail">{e.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="info-row">
            <Reveal className="info-card">
              <p className="label">Venue</p>
              <h3 className="event-title">{w.venue.name}</h3>
              <p className="event-detail">{w.venue.address}</p>
              <a className="link" href={w.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
                Get directions →
              </a>
            </Reveal>
            <Reveal className="info-card" delay={0.12}>
              <p className="label">Dress Code</p>
              <h3 className="event-title">{w.dressCode.title}</h3>
              <p className="event-detail">{w.dressCode.detail}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="party" className="section">
        <div className="party">
          <Reveal><h2 className="script-title">Wedding Party</h2></Reveal>
          <div className="party-cols">
            <div className="party-col">
              <Reveal><p className="label" style={{ color: "var(--rose-text)" }}>With Amanda</p></Reveal>
              {w.party.amanda.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}><Member person={p} tone="rose" /></Reveal>
              ))}
            </div>
            <div className="party-col">
              <Reveal><p className="label" style={{ color: "var(--sage-text)" }}>With Ross</p></Reveal>
              {w.party.ross.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}><Member person={p} tone="sage" /></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-names">{w.couple.short}</p>
        <p className="footer-meta">{w.date.numeric} · {w.venue.name.toUpperCase()}</p>
      </footer>
    </main>
  );
}
