import { useState } from "react";

const CATEGORIES = [
  { id: "all", label: "Tutti" },
  { id: "design", label: "Design & UX" },
  { id: "dev", label: "Sviluppo" },
  { id: "marketing", label: "Marketing & Analytics" },
  { id: "content", label: "Contenuti" },
  { id: "strategy", label: "Strategia" },
];

const CARDS = [
  {
    id: 1,
    type: "offerta",
    category: "design",
    macro: "Design & UX",
    user: { name: "Marta Ricci", city: "Milano", initials: "MR", color: "#E8D5FF" },
    title: "Come conduco una vera sessione di UX research con utenti reali",
    subtitle: "Lavoreremo su un caso reale del mio progetto attuale",
    description: "Ti mostro il mio setup completo: script di intervista, come gestire i silenzi, come prendere note senza perdere il filo. Niente slide, schermo condiviso.",
    duration: "35 min",
    dots: 4,
    tags: ["UX Research", "Interviste", "Figma"],
  },
  {
    id: 2,
    type: "richiesta",
    category: "dev",
    macro: "Sviluppo",
    user: { name: "Lorenzo Fava", city: "Bologna", initials: "LF", color: "#D5E8FF" },
    title: "Qualcuno mi spiega come struttura il proprio progetto Next.js in produzione?",
    subtitle: "Ho bisogno di vedere un progetto reale, non un tutorial",
    description: "Sono a un punto in cui i tutorial non bastano più. Voglio capire come organizza le cose qualcuno che lavora su Next.js tutti i giorni.",
    duration: "30 min",
    dots: 3,
    tags: ["Next.js", "React", "Architettura"],
  },
  {
    id: 3,
    type: "offerta",
    category: "marketing",
    macro: "Marketing & Analytics",
    user: { name: "Giulia Ferri", city: "Roma", initials: "GF", color: "#D5FFE8" },
    title: "Ti mostro come costruisco un report GA4 che i clienti capiscono davvero",
    subtitle: "Useremo dati reali anonimi di un e-commerce fashion",
    description: "Non il report standard. Il mio template dopo tre anni di tentativi falliti con clienti che non capivano i numeri. Pratico, visivo, difendibile.",
    duration: "40 min",
    dots: 5,
    tags: ["GA4", "Analytics", "Reporting"],
  },
  {
    id: 4,
    type: "offerta",
    category: "design",
    macro: "Design & UX",
    user: { name: "Andrea Conti", city: "Torino", initials: "AC", color: "#FFE8D5" },
    title: "Handoff design-developer: come evito che il mio lavoro si perda nella traduzione",
    subtitle: "Figma, annotazioni, e come parlo con i dev nel mio flusso quotidiano",
    description: "Dopo anni di frustrazione ho trovato un sistema che funziona. Ti mostro le mie annotazioni, come organizzo i componenti e come scrivo note che vengono lette.",
    duration: "25 min",
    dots: 3,
    tags: ["Figma", "Handoff", "Design System"],
  },
  {
    id: 5,
    type: "richiesta",
    category: "marketing",
    macro: "Marketing & Analytics",
    user: { name: "Sara Monti", city: "Napoli", initials: "SM", color: "#FFF5D5" },
    title: "Come si prezza un progetto di SEO per un cliente piccolo senza spaventarlo?",
    subtitle: "Ho bisogno di un confronto reale con chi lo fa",
    description: "Faccio SEO da due anni ma sulla parte commerciale sono ancora insicura. Voglio capire come altri freelance gestiscono il primo preventivo e la trattativa.",
    duration: "20 min",
    dots: 2,
    tags: ["SEO", "Freelance", "Pricing"],
  },
  {
    id: 6,
    type: "offerta",
    category: "dev",
    macro: "Sviluppo",
    user: { name: "Filippo Neri", city: "Firenze", initials: "FN", color: "#D5F5FF" },
    title: "Il mio ambiente di lavoro da sviluppatore: tutto quello che uso ogni giorno",
    subtitle: "Una sessione osservativa: guardi me che lavoro per 30 minuti",
    description: "Editor, estensioni, terminale, shortcut. Come organizzo una giornata, come debuggo, come tengo traccia di tutto. Nessuna spiegazione teorica.",
    duration: "30 min",
    dots: 3,
    tags: ["Developer Setup", "VS Code", "Workflow"],
  },
  {
    id: 7,
    type: "offerta",
    category: "strategy",
    macro: "Strategia",
    user: { name: "Elena Russo", city: "Milano", initials: "ER", color: "#F0D5FF" },
    title: "Come leggo un brief mal scritto e lo trasformo in qualcosa di lavorabile",
    subtitle: "Caso reale: un brief che ho ricevuto la settimana scorsa",
    description: "La skill più sottovalutata del digitale. Ti mostro le domande che faccio, come riorganizzo le informazioni, e come torno dal cliente con qualcosa di concreto.",
    duration: "35 min",
    dots: 4,
    tags: ["Strategy", "Brief", "Client Work"],
  },
  {
    id: 8,
    type: "richiesta",
    category: "design",
    macro: "Design & UX",
    user: { name: "Marco Belli", city: "Genova", initials: "MB", color: "#D5FFD5" },
    title: "Cerco qualcuno che mi mostri come costruisce un design system da zero",
    subtitle: "Progetto reale, non un caso studio inventato",
    description: "Ho sentito mille talk, letto tutti gli articoli. Voglio vedere le mani in pasta: le decisioni difficili, i compromessi, le cose che non funzionano.",
    duration: "40 min",
    dots: 5,
    tags: ["Design System", "Tokens", "Figma"],
  },
  {
    id: 9,
    type: "offerta",
    category: "content",
    macro: "Contenuti",
    user: { name: "Chiara Levi", city: "Venezia", initials: "CL", color: "#FFD5D5" },
    title: "Come scrivo copy per landing page che converte senza sembrare aggressivo",
    subtitle: "Lavoriamo su una tua pagina esistente o su un brief che porti tu",
    description: "Il mio metodo per trovare il tono giusto tra persuasione e rispetto. Copy che vende senza fare sentire il lettore manipolato. Funziona davvero.",
    duration: "35 min",
    dots: 4,
    tags: ["Copywriting", "Landing Page", "Conversion"],
  },
  {
    id: 10,
    type: "offerta",
    category: "marketing",
    macro: "Marketing & Analytics",
    user: { name: "Roberto Galli", city: "Bari", initials: "RG", color: "#D5FFFF" },
    title: "Come gestisco campagne Meta Ads con budget sotto i 500€ al mese",
    subtitle: "Struttura reale, non le best practice che trovi online",
    description: "Con budget piccoli tutto cambia. Ti mostro la mia struttura campagne, come ottimizziamo ogni euro, e cosa non funziona mai nonostante quello che dicono i guru.",
    duration: "30 min",
    dots: 4,
    tags: ["Meta Ads", "Performance", "Small Budget"],
  },
];

const TRENDING_TAGS = {
  all: ["Freelance mindset", "Client communication", "Pricing", "Portfolio", "Workflow", "Tool stack"],
  design: ["Figma tokens", "Design system", "UX Research", "Handoff", "Motion design"],
  dev: ["Next.js 14", "TypeScript", "API design", "Testing", "Deploy workflow"],
  marketing: ["GA4", "Meta Ads", "SEO locale", "Email marketing", "Analytics"],
  content: ["Copywriting", "SEO content", "Storytelling", "Brief", "Brand voice"],
  strategy: ["Positioning", "Brief reading", "Client work", "Pricing", "Stakeholder mgmt"],
};

const SUGGESTED_USERS = [
  { name: "Valentina Esposito", city: "Milano", initials: "VE", color: "#E8D5FF", skills: ["Brand Strategy", "Naming", "Workshop"] },
  { name: "Davide Martini", city: "Torino", initials: "DM", color: "#D5E8FF", skills: ["React Native", "API", "Firebase"] },
  { name: "Alessia Bruno", city: "Roma", initials: "AB", color: "#D5FFE8", skills: ["Email marketing", "Klaviyo", "Retention"] },
];

function Avatar({ initials, color, size = 36 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 600, color: "#1C1C1E", flexShrink: 0,
      fontFamily: "'DM Sans', sans-serif"
    }}>
      {initials}
    </div>
  );
}

function UserPopover({ user }) {
  return (
    <div style={{
      position: "absolute", top: "calc(100% + 8px)", left: 0, zIndex: 100,
      background: "#fff", borderRadius: 16, padding: "16px 20px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.12)", width: 220,
      border: "1px solid #F0EFED",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <Avatar initials={user.initials} color={user.color} size={40} />
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#1C1C1E" }}>{user.name}</div>
          <div style={{ fontSize: 12, color: "#6E6E73" }}>{user.city}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {user.skills?.map((s, i) => (
          <div key={i} style={{ fontSize: 12, color: "#3B5BFF", background: "#F0F4FF", borderRadius: 8, padding: "4px 10px", display: "inline-block", width: "fit-content" }}>{s}</div>
        ))}
      </div>
    </div>
  );
}

function Card({ card, onBook }) {
  const [hovered, setHovered] = useState(false);
  const [userHovered, setUserHovered] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        padding: "28px 32px",
        border: "1px solid",
        borderColor: hovered ? "#E0E0E0" : "#F0EFED",
        boxShadow: hovered
          ? "0 12px 40px rgba(0,0,0,0.10)"
          : "0 2px 12px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        marginBottom: 32,
        cursor: "default",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            background: card.type === "offerta" ? "#F0F4FF" : "#FFF5E8",
            color: card.type === "offerta" ? "#3B5BFF" : "#E07B00",
            fontSize: 11, fontWeight: 600, padding: "4px 12px",
            borderRadius: 20, letterSpacing: "0.02em", textTransform: "uppercase"
          }}>
            {card.type === "offerta" ? "● Offerta" : "○ Richiesta"}
          </span>
          <span style={{
            background: "#F5F5F5", color: "#6E6E73",
            fontSize: 11, padding: "4px 12px", borderRadius: 20
          }}>
            {card.macro}
          </span>
        </div>
      </div>

      {/* User row */}
      <div
        style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 18, cursor: "pointer" }}
        onMouseEnter={() => setUserHovered(true)}
        onMouseLeave={() => setUserHovered(false)}
      >
        <Avatar initials={card.user.initials} color={card.user.color} size={32} />
        <span style={{ fontSize: 13, color: "#6E6E73", fontWeight: 500 }}>
          {card.user.name} · <span style={{ fontWeight: 400 }}>{card.user.city}</span>
        </span>
        {userHovered && <UserPopover user={{ ...card.user, skills: card.tags }} />}
      </div>

      {/* Title */}
      <div style={{ fontSize: 22, fontWeight: 700, color: "#1C1C1E", lineHeight: 1.25, marginBottom: 8, fontFamily: "'DM Sans', sans-serif", letterSpacing: "-0.02em" }}>
        {card.title}
      </div>

      {/* Subtitle */}
      <div style={{ fontSize: 14, color: "#3B5BFF", fontWeight: 500, marginBottom: 14 }}>
        {card.subtitle}
      </div>

      {/* Description */}
      <div style={{ fontSize: 14, color: "#6E6E73", lineHeight: 1.65, marginBottom: 24 }}>
        {card.description}
      </div>

      {/* Tags */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {card.tags.map((tag, i) => (
          <span key={i} style={{
            fontSize: 12, color: "#6E6E73", background: "#F5F5F5",
            borderRadius: 12, padding: "4px 10px"
          }}>{tag}</span>
        ))}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, borderTop: "1px solid #F0EFED" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="#6E6E73" strokeWidth="1.5" />
              <path d="M8 5v3.5l2 2" stroke="#6E6E73" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 13, color: "#6E6E73", fontWeight: 500 }}>{card.duration}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2EC4B6" }} />
            <span style={{ fontSize: 13, color: "#2EC4B6", fontWeight: 700 }}>{card.dots} dot</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => setSaved(!saved)}
            style={{
              background: "transparent", border: "1.5px solid #E0E0E0",
              borderRadius: 14, padding: "8px 16px", fontSize: 13,
              color: saved ? "#3B5BFF" : "#6E6E73", cursor: "pointer",
              fontWeight: 500, transition: "all 0.2s",
              borderColor: saved ? "#3B5BFF" : "#E0E0E0",
            }}
          >
            {saved ? "✓ Salvato" : "Salva"}
          </button>
          <button
            onClick={() => onBook(card)}
            style={{
              background: "#3B5BFF", color: "#fff", border: "none",
              borderRadius: 18, padding: "10px 22px", fontSize: 14,
              fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
              boxShadow: "0 4px 16px rgba(59,91,255,0.25)",
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={e => e.target.style.background = "#2A4AEE"}
            onMouseLeave={e => e.target.style.background = "#3B5BFF"}
          >
            Prenota sessione
          </button>
        </div>
      </div>
    </div>
  );
}

function BookingModal({ card, onClose }) {
  const [duration, setDuration] = useState("30");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) return (
    <div style={overlayStyle}>
      <div style={{ ...modalStyle, textAlign: "center", padding: "48px 40px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#1C1C1E", marginBottom: 8 }}>Richiesta inviata</div>
        <div style={{ fontSize: 14, color: "#6E6E73", marginBottom: 32 }}>
          {card.user.name} riceverà la tua richiesta e ti risponderà presto.
        </div>
        <button onClick={onClose} style={primaryBtn}>Chiudi</button>
      </div>
    </div>
  );

  return (
    <div style={overlayStyle} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={modalStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#6E6E73", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Prenota sessione con</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar initials={card.user.initials} color={card.user.color} size={36} />
              <span style={{ fontSize: 16, fontWeight: 600, color: "#1C1C1E" }}>{card.user.name}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 20, color: "#6E6E73", padding: 4 }}>✕</button>
        </div>

        <div style={{ fontSize: 16, fontWeight: 600, color: "#1C1C1E", marginBottom: 20, lineHeight: 1.3 }}>
          {card.title}
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6E6E73", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Durata</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["20", "30", "40"].map(d => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                style={{
                  padding: "10px 20px", borderRadius: 14, border: "1.5px solid",
                  borderColor: duration === d ? "#3B5BFF" : "#E0E0E0",
                  background: duration === d ? "#F0F4FF" : "#fff",
                  color: duration === d ? "#3B5BFF" : "#6E6E73",
                  fontWeight: duration === d ? 600 : 500, fontSize: 14,
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                {d} min
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6E6E73", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Il tuo messaggio <span style={{ color: "#E07B00" }}>*</span>
          </div>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Presentati brevemente e spiega cosa speri di portare a casa da questa sessione..."
            style={{
              width: "100%", minHeight: 100, borderRadius: 14, border: "1.5px solid",
              borderColor: message ? "#3B5BFF" : "#E0E0E0", padding: "14px 16px",
              fontSize: 14, color: "#1C1C1E", resize: "none", fontFamily: "'DM Sans', sans-serif",
              outline: "none", lineHeight: 1.6, boxSizing: "border-box",
              transition: "border-color 0.2s",
            }}
          />
        </div>

        <div style={{ background: "#F8F9FF", borderRadius: 14, padding: "16px 20px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, color: "#6E6E73" }}>Costo sessione</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2EC4B6" }} />
            <span style={{ fontSize: 18, fontWeight: 700, color: "#2EC4B6" }}>{card.dots} dot</span>
          </div>
        </div>

        <button
          onClick={() => message.trim() && setSent(true)}
          style={{ ...primaryBtn, opacity: message.trim() ? 1 : 0.4, width: "100%", padding: "14px 0" }}
        >
          Invia richiesta
        </button>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
  display: "flex", alignItems: "center", justifyContent: "center",
  zIndex: 1000, backdropFilter: "blur(4px)",
};

const modalStyle = {
  background: "#fff", borderRadius: 24, padding: "36px 40px",
  width: "100%", maxWidth: 520, boxShadow: "0 24px 80px rgba(0,0,0,0.18)",
};

const primaryBtn = {
  background: "#3B5BFF", color: "#fff", border: "none",
  borderRadius: 18, padding: "12px 28px", fontSize: 15,
  fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
};

export default function PixelFeed() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTypes, setActiveTypes] = useState({ offerta: true, richiesta: true });
  const [bookingCard, setBookingCard] = useState(null);
  const [searchVal, setSearchVal] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);

  const toggleType = (type) => {
    setActiveTypes(prev => {
      const next = { ...prev, [type]: !prev[type] };
      // prevent both off
      if (!next.offerta && !next.richiesta) return prev;
      return next;
    });
  };

  const filtered = CARDS.filter(c =>
    (activeCategory === "all" || c.category === activeCategory) &&
    activeTypes[c.type] &&
    (searchVal === "" || c.title.toLowerCase().includes(searchVal.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(searchVal.toLowerCase())))
  );

  const tags = TRENDING_TAGS[activeCategory] || TRENDING_TAGS.all;

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{ minHeight: "100vh", background: "#FAFAF9", fontFamily: "'DM Sans', sans-serif", color: "#1C1C1E" }}>

        {/* Header */}
        <header style={{
          position: "sticky", top: 0, height: 72, background: "rgba(250,250,249,0.92)",
          backdropFilter: "blur(12px)", zIndex: 50, borderBottom: "1px solid #F0EFED",
          display: "flex", alignItems: "center", padding: "0 40px", gap: 24,
        }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#1C1C1E", letterSpacing: "-0.04em", flexShrink: 0 }}>
            pixel<span style={{ color: "#3B5BFF" }}>.</span>
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>
              <input
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                onFocus={() => setSearchFocus(true)}
                onBlur={() => setTimeout(() => setSearchFocus(false), 200)}
                placeholder="Cerca una skill, un tool, un argomento..."
                style={{
                  width: "100%", padding: "10px 16px 10px 40px",
                  borderRadius: 14, border: "1.5px solid",
                  borderColor: searchFocus ? "#3B5BFF" : "#E8E8E6",
                  background: searchFocus ? "#fff" : "#F2F1EF",
                  fontSize: 14, outline: "none", boxSizing: "border-box",
                  color: "#1C1C1E", transition: "all 0.2s",
                }}
              />
              <svg style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="#6E6E73" strokeWidth="1.5" />
                <path d="M11 11l2.5 2.5" stroke="#6E6E73" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {searchFocus && searchVal === "" && (
                <div style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, background: "#fff", borderRadius: 14, border: "1px solid #F0EFED", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", padding: "12px 16px", zIndex: 100 }}>
                  <div style={{ fontSize: 11, color: "#6E6E73", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>Ricerche popolari</div>
                  {["Figma workflow", "Meta Ads budget piccolo", "UX Research script", "Next.js architettura"].map((s, i) => (
                    <div key={i} onClick={() => setSearchVal(s)} style={{ fontSize: 14, color: "#1C1C1E", padding: "8px 0", cursor: "pointer", borderBottom: i < 3 ? "1px solid #F5F5F5" : "none" }}>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <button style={{
            background: "#3B5BFF", color: "#fff", border: "none",
            borderRadius: 18, padding: "10px 20px", fontSize: 14,
            fontWeight: 600, cursor: "pointer", flexShrink: 0,
            boxShadow: "0 4px 16px rgba(59,91,255,0.25)",
          }}>
            + Crea Pixel
          </button>
          <div>
            <Avatar initials="TU" color="#E8D5FF" size={40} />
          </div>
        </header>

        <div style={{ display: "flex", maxWidth: 1440, margin: "0 auto", padding: "0 40px" }}>

          {/* Sidebar left */}
          <aside style={{ width: 260, flexShrink: 0, paddingTop: 40, paddingRight: 40 }}>
            {[
              { icon: "◈", label: "Esplora" },
              { icon: "○", label: "Le mie sessioni" },
              { icon: "◇", label: "Salvati" },
              { icon: "◉", label: "I miei Dot", dot: true },
              { icon: "◎", label: "Profilo" },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 14px", borderRadius: 12, marginBottom: 4,
                cursor: "pointer", color: i === 0 ? "#3B5BFF" : "#6E6E73",
                background: i === 0 ? "#F0F4FF" : "transparent",
                fontWeight: i === 0 ? 600 : 500, fontSize: 14,
                transition: "all 0.15s",
              }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                {item.label}
                {item.dot && <span style={{ marginLeft: "auto", background: "#2EC4B6", color: "#fff", borderRadius: 10, fontSize: 11, fontWeight: 700, padding: "2px 8px" }}>12</span>}
              </div>
            ))}

            <div style={{ marginTop: 32, padding: "20px 16px", background: "#fff", borderRadius: 16, border: "1px solid #F0EFED" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1C1C1E", marginBottom: 4 }}>I tuoi Dot</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: "#2EC4B6" }}>12</span>
                <span style={{ fontSize: 13, color: "#6E6E73" }}>disponibili</span>
              </div>
              <div style={{ height: 6, background: "#F0EFED", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: "40%", height: "100%", background: "linear-gradient(90deg, #2EC4B6, #3B5BFF)", borderRadius: 4 }} />
              </div>
              <div style={{ fontSize: 11, color: "#6E6E73", marginTop: 8 }}>Condividi per guadagnarne altri</div>
            </div>
          </aside>

          {/* Main feed */}
          <main style={{ flex: 1, maxWidth: 760, paddingTop: 40 }}>

            {/* Category bar + Type filter */}
            <div style={{ marginBottom: 32 }}>
              {/* Category pills */}
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 14 }}>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    style={{
                      padding: "9px 20px", borderRadius: 20, border: "1.5px solid",
                      borderColor: activeCategory === cat.id ? "#3B5BFF" : "#E8E8E6",
                      background: activeCategory === cat.id ? "#3B5BFF" : "#fff",
                      color: activeCategory === cat.id ? "#fff" : "#6E6E73",
                      fontSize: 14, fontWeight: 500, cursor: "pointer",
                      whiteSpace: "nowrap", transition: "all 0.2s",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Type filter — visually separated */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 10, borderTop: "1px solid #F0EFED" }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#AEAEB2", letterSpacing: "0.06em", textTransform: "uppercase", marginRight: 2 }}>Mostra</span>
                {[
                  { key: "offerta", label: "● Offerte", activeColor: "#3B5BFF", activeBg: "#F0F4FF" },
                  { key: "richiesta", label: "○ Richieste", activeColor: "#E07B00", activeBg: "#FFF5E8" },
                ].map(({ key, label, activeColor, activeBg }) => {
                  const isActive = activeTypes[key];
                  return (
                    <button
                      key={key}
                      onClick={() => toggleType(key)}
                      style={{
                        padding: "5px 14px", borderRadius: 20, border: "1.5px solid",
                        borderColor: isActive ? activeColor : "#E8E8E6",
                        background: isActive ? activeBg : "transparent",
                        color: isActive ? activeColor : "#AEAEB2",
                        fontSize: 12, fontWeight: isActive ? 600 : 500,
                        cursor: "pointer", transition: "all 0.2s",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feed */}
            <div>
              {filtered.length === 0 ? (
                <div style={{ textAlign: "center", padding: "80px 0", color: "#6E6E73" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>◎</div>
                  <div style={{ fontSize: 16 }}>Nessun risultato trovato</div>
                </div>
              ) : (
                filtered.map(card => (
                  <Card key={card.id} card={card} onBook={setBookingCard} />
                ))
              )}
            </div>
          </main>

          {/* Sidebar right */}
          <aside style={{ width: 300, flexShrink: 0, paddingTop: 40, paddingLeft: 48 }}>

            {/* Trending tags */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E", marginBottom: 14, letterSpacing: "-0.01em" }}>
                Tag di tendenza
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    onClick={() => setSearchVal(tag)}
                    style={{
                      fontSize: 13, color: "#3B5BFF", background: "#F0F4FF",
                      borderRadius: 12, padding: "6px 12px", cursor: "pointer",
                      fontWeight: 500, transition: "all 0.15s",
                    }}
                    onMouseEnter={e => e.target.style.background = "#E4ECFF"}
                    onMouseLeave={e => e.target.style.background = "#F0F4FF"}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Suggested users */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E", marginBottom: 14 }}>
                Profili consigliati
              </div>
              {SUGGESTED_USERS.map((u, i) => (
                <div key={i} style={{
                  background: "#fff", borderRadius: 16, padding: "16px 18px",
                  border: "1px solid #F0EFED", marginBottom: 10,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <Avatar initials={u.initials} color={u.color} size={34} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1E" }}>{u.name}</div>
                      <div style={{ fontSize: 11, color: "#6E6E73" }}>{u.city}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {u.skills.map((s, j) => (
                      <span key={j} style={{ fontSize: 11, color: "#6E6E73", background: "#F5F5F5", borderRadius: 8, padding: "3px 8px" }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ background: "linear-gradient(135deg, #3B5BFF, #6B8AFF)", borderRadius: 20, padding: "24px 22px", color: "#fff" }}>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>
                Hai qualcosa da condividere?
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 18, lineHeight: 1.5 }}>
                Crea un Pixel e guadagna Dot condividendo quello che sai davvero fare.
              </div>
              <button style={{
                background: "#fff", color: "#3B5BFF", border: "none",
                borderRadius: 14, padding: "10px 20px", fontSize: 13,
                fontWeight: 700, cursor: "pointer", width: "100%",
                fontFamily: "'DM Sans', sans-serif",
              }}>
                Crea il tuo Pixel
              </button>
            </div>
          </aside>
        </div>

        {/* Modal */}
        {bookingCard && <BookingModal card={bookingCard} onClose={() => setBookingCard(null)} />}
      </div>
    </>
  );
}
