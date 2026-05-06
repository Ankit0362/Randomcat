import { useState, useEffect } from "react";
import "./App.css";

const CAT_DATA = {
  weight: { imperial: "9 - 12", metric: "4 - 6" },
  id: 29,
  name: "Dragon Li",
  vetstreet_url: "http://www.vetstreet.com/cats/li-hua",
  temperament: "Intelligent, Friendly, Gentle, Loving, Loyal",
  origin: "China",
  country_codes: "CN",
  country_code: "CN",
  description:
    "The Dragon Li is loyal, but not particularly affectionate. They are known to be very intelligent, and their natural breed status means that they're very active. She is gentle with people, and has a reputation as a talented hunter of rats and other vermin.",
  life_span: "12 - 15",
  indoor: 1,
  alt_names: "Chinese Lia Hua, Lí hua māo (貍花貓), Li Hua",
  adaptability: 3,
  affection_level: 3,
  child_friendly: 3,
  cat_friendly: 3,
  dog_friendly: 3,
  energy_level: 3,
  grooming: 1,
  health_issues: 1,
  intelligence: 3,
  shedding_level: 3,
  social_needs: 4,
  stranger_friendly: 3,
  vocalisation: 3,
  experimental: 0,
  hairless: 0,
  natural: 1,
  rare: 0,
  rex: 0,
  suppressed_tail: 0,
  short_legs: 0,
  wikipedia_url: "https://en.wikipedia.org/wiki/Dragon_Li",
  hypoallergenic: 0,
  image: "https://cdn2.thecatapi.com/images/BQMSld0A0.jpg",
};

const TRAITS = [
  { key: "adaptability",     label: "Adaptability",      icon: "🔄" },
  { key: "affection_level",  label: "Affection Level",   icon: "💛" },
  { key: "child_friendly",   label: "Child Friendly",    icon: "👶" },
  { key: "cat_friendly",     label: "Cat Friendly",      icon: "🐱" },
  { key: "dog_friendly",     label: "Dog Friendly",      icon: "🐶" },
  { key: "energy_level",     label: "Energy Level",      icon: "⚡" },
  { key: "grooming",         label: "Grooming",          icon: "✂️" },
  { key: "health_issues",    label: "Health Issues",     icon: "🏥" },
  { key: "intelligence",     label: "Intelligence",      icon: "🧩" },
  { key: "shedding_level",   label: "Shedding Level",    icon: "💨" },
  { key: "social_needs",     label: "Social Needs",      icon: "🫂" },
  { key: "stranger_friendly",label: "Stranger Friendly", icon: "👋" },
  { key: "vocalisation",     label: "Vocalisation",      icon: "🔊" },
];

const FLAGS = [
  { key: "natural",        label: "Natural Breed",   icon: "🌿" },
  { key: "experimental",   label: "Experimental",    icon: "🧪" },
  { key: "hairless",       label: "Hairless",        icon: "✂️" },
  { key: "rare",           label: "Rare",            icon: "💎" },
  { key: "rex",            label: "Rex",             icon: "🌀" },
  { key: "short_legs",     label: "Short Legs",      icon: "🐾" },
  { key: "hypoallergenic", label: "Hypoallergenic",  icon: "🌸" },
];

function TraitBar({ value }) {
  return (
    <div className="trait-bar-wrap">
      <div
        className="trait-bar"
        style={{ "--pct": `${(value / 5) * 100}%` }}
      />
    </div>
  );
}

function App() {
  const [cat, setCat] = useState(CAT_DATA);
  const [loading, setLoading] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // Optionally re-fetch a random cat; falls back to static data on error
  async function fetchCat() {
    setLoading(true);
    setImgLoaded(false);
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/cats/cat/random"
      );
      const json = await res.json();
      if (json.success && json.data) setCat(json.data);
    } catch {
      setCat(CAT_DATA);
    } finally {
      setLoading(false);
    }
  }

  const temperamentList = cat.temperament
    ? cat.temperament.split(",").map((t) => t.trim())
    : [];

  return (
    <div className="app">
      {/* ── decorative paws ── */}
      <div className="bg-decor" aria-hidden="true">
        {["paw1","paw2","paw3","paw4"].map((c) => (
          <span key={c} className={`paw ${c}`}>🐾</span>
        ))}
      </div>

      <div className="page">

        {/* ── HERO ── */}
        <header className="hero-card">
          <div className="hero-image-col">
            <div className={`hero-img-wrap ${imgLoaded ? "loaded" : ""}`}>
              {!imgLoaded && <div className="img-skeleton" />}
              <img
                src={cat.image || "https://cdn2.thecatapi.com/images/BQMSld0A0.jpg"}
                alt={cat.name}
                onLoad={() => setImgLoaded(true)}
                style={{ opacity: imgLoaded ? 1 : 0 }}
              />
              <div className="img-overlay" />
              <div className="badge-origin">🇨🇳 {cat.origin}</div>
            </div>
          </div>

          <div className="hero-info">
            <p className="hero-tag">✦ Cat Breed Profile</p>
            <h1 className="hero-name">{cat.name}</h1>
            {cat.alt_names && (
              <p className="hero-alt">{cat.alt_names}</p>
            )}

            <div className="chip-row">
              {cat.indoor === 1 && <span className="chip">🏠 Indoor</span>}
              {cat.natural === 1 && <span className="chip">🌿 Natural Breed</span>}
              <span className="chip">🐭 Skilled Hunter</span>
            </div>

            <p className="hero-desc">{cat.description}</p>

            <div className="quick-stats">
              <div className="qs-item">
                <span className="qs-label">Life Span</span>
                <span className="qs-val">{cat.life_span} yrs</span>
              </div>
              <div className="qs-divider" />
              <div className="qs-item">
                <span className="qs-label">Weight (lbs)</span>
                <span className="qs-val">{cat.weight?.imperial}</span>
              </div>
              <div className="qs-divider" />
              <div className="qs-item">
                <span className="qs-label">Weight (kg)</span>
                <span className="qs-val">{cat.weight?.metric}</span>
              </div>
            </div>

            <div className="hero-actions">
              {cat.vetstreet_url && (
                <a href={cat.vetstreet_url} target="_blank" rel="noopener" className="btn btn-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  VetStreet
                </a>
              )}
              {cat.wikipedia_url && (
                <a href={cat.wikipedia_url} target="_blank" rel="noopener" className="btn btn-secondary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  Wikipedia
                </a>
              )}
              <button className="btn btn-ghost" onClick={fetchCat} disabled={loading}>
                {loading ? "Loading…" : "🎲 Random Cat"}
              </button>
            </div>
          </div>
        </header>

        {/* ── TEMPERAMENT ── */}
        <section className="section">
          <h2 className="section-title">Temperament</h2>
          <div className="temp-chips">
            {temperamentList.map((t) => (
              <span key={t} className="temp-chip">{t}</span>
            ))}
          </div>
        </section>

        {/* ── TRAIT RATINGS ── */}
        <section className="section">
          <h2 className="section-title">Trait Ratings</h2>
          <div className="traits-grid">
            {TRAITS.map(({ key, label, icon }) => (
              <div key={key} className="trait-card">
                <span className="trait-icon">{icon}</span>
                <span className="trait-label">{label}</span>
                <TraitBar value={cat[key] ?? 0} />
                <span className="trait-score">{cat[key] ?? 0} / 5</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── BREED FLAGS ── */}
        <section className="section">
          <h2 className="section-title">Breed Characteristics</h2>
          <div className="flags-grid">
            {FLAGS.map(({ key, label, icon }) => (
              <div key={key} className={`flag-card ${cat[key] ? "active" : "inactive"}`}>
                <span className="flag-icon">{icon}</span>
                <span className="flag-label">{label}</span>
                <span className="flag-status">{cat[key] ? "Yes" : "No"}</span>
              </div>
            ))}
          </div>
        </section>

      
      </div>
    </div>
  );
}

export default App;
