import { wedding, type Person } from "@/content/wedding";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";
import Nav from "@/components/Nav";
import { HeroWaves, WaveEdge, Squiggle } from "@/components/Waves";

function InfoIcon({ kind }: { kind: "gift" | "hotel" }) {
  return (
    <svg className="soon-icon" viewBox="0 0 24 24" aria-hidden="true">
      {kind === "gift" ? (
        <>
          <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
          <path d="M5 12.5v8h14v-8M12 8.5v12M12 8.5C10.5 5 7 4.5 7 6.6 7 8.2 9.8 8.5 12 8.5ZM12 8.5c1.5-3.5 5-4 5-1.9 0 1.6-2.8 1.9-5 1.9Z" />
        </>
      ) : (
        <>
          <path d="M3 20V6M3 16h18v4M21 16v-3.5a3 3 0 0 0-3-3h-7v6.5" />
          <circle cx="7" cy="12" r="2" />
        </>
      )}
    </svg>
  );
}

function initials(name: string) {
  return name
    .replace(/\b(Sr|Jr)\.?$/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Member({ person, tone }: { person: Person; tone: "rose" | "sage" }) {
  return (
    <div className="member">
      <div className={`avatar avatar-${tone}`}>
        {person.photo ? (
          <img src={person.photo} alt={person.name} />
        ) : (
          <span className="avatar-initials" aria-hidden="true">{initials(person.name)}</span>
        )}
      </div>
      <div>
        <p className="member-name">{person.name}</p>
        {person.role ? <p className="member-role">{person.role}</p> : null}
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
          <span className="ticker-shell" aria-hidden="true">~</span>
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

      {/* Sunset over the Sound */}
      <header id="top" className="hero">
        <div className="sun" aria-hidden="true" />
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
        <HeroWaves />
      </header>

      {/* Snapshots on the sand */}
      <section className="shore" aria-label="Photos">
        <div className="snapshots">
          {w.heroPhotos.map((p, i) => (
            <Reveal key={i} delay={i * 0.15} className={`snap-wrap snap-${i + 1}`}>
              <figure className="snap">
                <img src={p.photo} alt={p.alt} loading={i === 1 ? "eager" : "lazy"} />
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="ticker" aria-label={w.ticker.join(" · ")}>
          <div className="ticker-track">
            <TickerRun />
            <TickerRun hidden />
          </div>
        </div>
      </section>

      <section id="story" className="section story-wrap">
        <div className="story">
          <Reveal><h2 className="script-title">Our Story</h2></Reveal>
          <Reveal delay={0.1}><p className="body">{w.story.howWeMet}</p></Reveal>
          <Reveal delay={0.15}><Squiggle /></Reveal>
          <Reveal delay={0.2}>
            <h3 className="label" style={{ color: "var(--rose-text)" }}>The Proposal</h3>
          </Reveal>
          <Reveal delay={0.25}><p className="body">{w.story.proposal}</p></Reveal>
        </div>
      </section>

      <section id="schedule" className="section schedule-wrap">
        <WaveEdge color="var(--sand)" flip />
        <div className="schedule">
          <Reveal className="schedule-head">
            <h2 className="script-title">The Schedule</h2>
            <p className="label">{w.date.long}</p>
          </Reveal>
          <ol className="timeline">
            {w.schedule.map((e, i) => (
              <Reveal as="li" className="event" key={e.title} delay={i * 0.12}>
                <span className="event-marker" aria-hidden="true" />
                <p className="event-time">{e.time}</p>
                <div className="event-body">
                  <h3 className="event-title">{e.title}</h3>
                  {e.detail ? <p className="event-detail">{e.detail}</p> : null}
                </div>
              </Reveal>
            ))}
          </ol>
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
        <WaveEdge color="var(--sand)" />
      </section>

      <section id="party" className="section party-wrap">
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

      <section id="details" className="section soon-wrap" aria-label="Registries and hotel information">
        <div className="soon-row">
          {[
            { info: w.registry, kind: "gift" as const },
            { info: w.hotels, kind: "hotel" as const },
          ].map(({ info, kind }, i) => (
            <Reveal key={info.title} className="soon-card" delay={i * 0.12}>
              <InfoIcon kind={kind} />
              <h2 className="soon-title">{info.title}</h2>
              <p className="soon-text">{info.text}</p>
              {info.links.length > 0 ? (
                <div className="soon-links">
                  {info.links.map((l) => (
                    <a key={l.url} className="pill" href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.label} →
                    </a>
                  ))}
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="footer">
        <WaveEdge color="var(--sand)" flip className="footer-wave" />
        <p className="footer-names">{w.couple.short}</p>
        <p className="footer-meta">{w.date.numeric} · {w.venue.name.toUpperCase()}</p>
      </footer>
    </main>
  );
}
