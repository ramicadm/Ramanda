import { wedding, type Person } from "@/content/wedding";

function Photo({ src, alt, tone, label }: { src: string; alt: string; tone: "rose" | "sage"; label: string }) {
  if (src) return <img src={src} alt={alt} />;
  return <div className={`placeholder ph-${tone}`} aria-hidden="true">{label}</div>;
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

export default function Home() {
  const w = wedding;
  return (
    <main>
      <header id="top" className="hero">
        <nav className="nav" aria-label="Sections">
          <a href="#story">Our Story</a>
          <a href="#schedule">Schedule</a>
          <a href="#party">Wedding Party</a>
        </nav>
        <div className="hero-body">
          <p className="label hero-label">Save the date</p>
          <h1 className="hero-names">{w.couple.short}</h1>
          <p className="hero-full">{w.couple.full}</p>
          <div className="hero-meta">
            <time dateTime={w.date.iso}>{w.date.numeric}</time>
            <span className="dot" aria-hidden="true" />
            <span>{w.venue.city}</span>
          </div>
        </div>
      </header>

      <div className="photo-row">
        {w.heroPhotos.map((p, i) => (
          <Photo key={i} src={p.photo} alt={p.alt} tone={i % 2 ? "sage" : "rose"} label={`Photo ${i + 1}`} />
        ))}
      </div>

      <section id="story" className="section">
        <div className="story">
          <h2 className="script-title">Our Story</h2>
          <p className="body">{w.story.howWeMet}</p>
          <div className="rule" aria-hidden="true" />
          <h3 className="label" style={{ color: "var(--rose-text)" }}>The Proposal</h3>
          <p className="body">{w.story.proposal}</p>
        </div>
      </section>

      <section id="schedule" className="section schedule-wrap">
        <div className="schedule">
          <div className="schedule-head">
            <h2 className="script-title">The Schedule</h2>
            <p className="label">{w.date.long}</p>
          </div>
          <div>
            {w.schedule.map((e) => (
              <div className="event" key={e.title}>
                <p className="event-time">{e.time}</p>
                <div className="event-body">
                  <h3 className="event-title">{e.title}</h3>
                  <p className="event-detail">{e.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="info-row">
            <div className="info-card">
              <p className="label">Venue</p>
              <h3 className="event-title">{w.venue.name}</h3>
              <p className="event-detail">{w.venue.address}</p>
              <a className="link" href={w.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
                Get directions →
              </a>
            </div>
            <div className="info-card">
              <p className="label">Dress Code</p>
              <h3 className="event-title">{w.dressCode.title}</h3>
              <p className="event-detail">{w.dressCode.detail}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="party" className="section">
        <div className="party">
          <h2 className="script-title">Wedding Party</h2>
          <div className="party-cols">
            <div className="party-col">
              <p className="label" style={{ color: "var(--rose-text)" }}>With Amanda</p>
              {w.party.amanda.map((p, i) => <Member key={i} person={p} tone="rose" />)}
            </div>
            <div className="party-col">
              <p className="label" style={{ color: "var(--sage-text)" }}>With Ross</p>
              {w.party.ross.map((p, i) => <Member key={i} person={p} tone="sage" />)}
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
