import React from 'react'
import Navbar from '../components/Navbar'
import { useState, useEffect, useRef } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const heroSlides = [
  {
    id: 1,
    eyebrow: "END OF SEASON SALE",
    headline: "UP TO 60% OFF",
    sub: "The originals, at their best price.",
    cta: "Shop the Sale",
    ctaLink: "#sale",
    bg: "#1a1a1a",
    accent: "#E63027",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=80",
    imgAlt: "Person in Levi's jeans",
    align: "left",
  },
  {
    id: 2,
    eyebrow: "NEW ARRIVALS",
    headline: "501® ORIGINALS",
    sub: "The jean that started everything.",
    cta: "Shop Men's",
    ctaLink: "#men",
    bg: "#0d1b2a",
    accent: "#C8A96A",
    img: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=900&q=80",
    imgAlt: "Denim collection",
    align: "right",
  },
  {
    id: 3,
    eyebrow: "WOMEN'S EDIT",
    headline: "WEAR YOUR STORY",
    sub: "Ribcage, Flare, Wide Leg — find your fit.",
    cta: "Shop Women's",
    ctaLink: "#women",
    bg: "#1c1412",
    accent: "#D4A5A5",
    img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80",
    imgAlt: "Women's denim collection",
    align: "left",
  },
];

const categories = [
  {
    id: "men",
    label: "MEN",
    tag: "New Season",
    img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=700&q=80",
    link: "#men",
  },
  {
    id: "women",
    label: "WOMEN",
    tag: "Trending Now",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80",
    link: "#women",
  },
  {
    id: "sale",
    label: "SALE",
    tag: "Up to 60% Off",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&q=80",
    link: "#sale",
  },
];

const fits = [
  { name: "501® Original", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", desc: "The icon. Straight leg, button fly." },
  { name: "511™ Slim", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80", desc: "Lean through the thigh. Always clean." },
  { name: "568™ Loose", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80", desc: "Relaxed seat, easy movement." },
  { name: "Ribcage Straight", img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80", desc: "High rise, sits at the ribcage." },
];

const offers = [
  { code: "LEVIEOSS12", label: "Extra 12% Off", condition: "On orders above ₹4,999" },
  { code: "LEVIAPP20", label: "20% Off on App", condition: "Download & shop on app" },
];

const footerLinks = {
  "Customer Care": ["Track Order", "Returns & Exchanges", "Store Locator", "Size Guide", "FAQ"],
  "About Levi's": ["Our Story", "Sustainability", "Careers", "Press"],
  "Explore": ["Men", "Women", "Sale", "New Arrivals", "Gift Cards"],
};

// ── ANNOUNCEMENT BAR ──────────────────────────────────────────────────────────
function AnnouncementBar() {
  const msgs = [
    "🔥 EOSS — Min 40% to 60% OFF · LIVE NOW",
    "Extra 12% Off on orders above ₹4,999 · Use code LEVIEOSS12",
    "Free shipping on orders above ₹999",
    "Download the Levi's App for exclusive offers",
  ];
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % msgs.length);
        setFade(true);
      }, 300);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      background: "#E63027", color: "#fff", textAlign: "center",
      padding: "10px 16px", fontSize: "13px", fontWeight: 600,
      letterSpacing: "0.04em", position: "relative", zIndex: 10,
    }}>
      <span style={{ transition: "opacity 0.3s", opacity: fade ? 1 : 0, display: "inline-block" }}>
        {msgs[idx]}
      </span>
    </div>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = (i) => {
    if (animating || i === current) return;
    setAnimating(true);
    setCurrent(i);
    setTimeout(() => setAnimating(false), 700);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAnimating(true);
      setCurrent((c) => (c + 1) % heroSlides.length);
      setTimeout(() => setAnimating(false), 700);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const slide = heroSlides[current];

  return (
    <section style={{
      position: "relative", width: "100%", height: "clamp(480px, 80vh, 720px)",
      overflow: "hidden", background: slide.bg, transition: "background 0.7s ease",
    }}>
      {/* Image */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${slide.img})`,
        backgroundSize: "cover",
        backgroundPosition: slide.align === "right" ? "left center" : "right center",
        opacity: animating ? 0 : 0.55,
        transition: "opacity 0.7s ease",
      }} />

      {/* Gradient overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: slide.align === "left"
          ? "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)"
          : "linear-gradient(270deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)",
      }} />

      {/* Text */}
      <div style={{
        position: "absolute", top: "50%", transform: "translateY(-50%)",
        [slide.align === "left" ? "left" : "right"]: "clamp(24px, 8%, 100px)",
        maxWidth: 520,
        opacity: animating ? 0 : 1,
        transition: "opacity 0.5s ease 0.1s",
      }}>
        <p style={{
          color: slide.accent, fontSize: "12px", fontWeight: 800,
          letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16,
        }}>
          {slide.eyebrow}
        </p>
        <h1 style={{
          color: "#fff", fontSize: "clamp(3rem, 7vw, 6rem)",
          fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em",
          textTransform: "uppercase", marginBottom: 16,
          fontFamily: "'Arial Black', 'Helvetica Neue', sans-serif",
        }}>
          {slide.headline}
        </h1>
        <p style={{
          color: "rgba(255,255,255,0.8)", fontSize: "clamp(14px, 2vw, 18px)",
          marginBottom: 32, fontWeight: 400,
        }}>
          {slide.sub}
        </p>
        <a href={slide.ctaLink} style={{
          display: "inline-block", background: "#fff", color: "#000",
          padding: "14px 32px", fontSize: "13px", fontWeight: 800,
          letterSpacing: "0.1em", textTransform: "uppercase",
          textDecoration: "none",
          transition: "background 0.2s, color 0.2s",
        }}
          onMouseEnter={e => { e.target.style.background = slide.accent; e.target.style.color = "#fff"; }}
          onMouseLeave={e => { e.target.style.background = "#fff"; e.target.style.color = "#000"; }}
        >
          {slide.cta}
        </a>
      </div>

      {/* Slide counter */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: 10, alignItems: "center",
      }}>
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            width: i === current ? 28 : 8, height: 8,
            borderRadius: 4, border: "none", cursor: "pointer",
            background: i === current ? "#fff" : "rgba(255,255,255,0.35)",
            transition: "all 0.4s ease", padding: 0,
          }} />
        ))}
      </div>

      {/* Slide number */}
      <div style={{
        position: "absolute", top: 32, right: 32,
        color: "rgba(255,255,255,0.4)", fontSize: "12px", fontWeight: 700,
        letterSpacing: "0.1em",
      }}>
        {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
      </div>
    </section>
  );
}

// ── OFFER TICKER ──────────────────────────────────────────────────────────────
function OfferTicker() {
  return (
    <section style={{
      background: "#111", color: "#fff", padding: "18px 24px",
      display: "flex", gap: 40, justifyContent: "center",
      flexWrap: "wrap", alignItems: "center",
    }}>
      {offers.map((o) => (
        <div key={o.code} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            background: "#E63027", color: "#fff", fontSize: "11px",
            fontWeight: 800, padding: "4px 10px", letterSpacing: "0.08em",
          }}>
            {o.label}
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: 2 }}>
              {o.condition}
            </div>
            <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em" }}>
              {o.code}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

// ── CATEGORY GRID ─────────────────────────────────────────────────────────────
function CategoryGrid() {
  const [hovered, setHovered] = useState(null);

  return (
    <section style={{ padding: "60px 24px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <p style={{
          fontSize: "11px", fontWeight: 800, letterSpacing: "0.2em",
          color: "#E63027", textTransform: "uppercase", marginBottom: 8,
        }}>SHOP BY</p>
        <h2 style={{
          fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
          textTransform: "uppercase", letterSpacing: "-0.02em",
          fontFamily: "'Arial Black', sans-serif",
        }}>Category</h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16, maxWidth: 1200, margin: "0 auto",
      }}>
        {categories.map((cat) => (
          <a key={cat.id} href={cat.link}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              position: "relative", display: "block",
              overflow: "hidden", textDecoration: "none",
              aspectRatio: cat.id === "sale" ? "3/4" : "3/4",
              background: "#111",
            }}>
            <img
              src={cat.img}
              alt={cat.label}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                transition: "transform 0.6s ease, opacity 0.4s",
                transform: hovered === cat.id ? "scale(1.06)" : "scale(1)",
                opacity: hovered === cat.id ? 0.7 : 0.9,
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)",
            }} />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 24px",
            }}>
              <p style={{
                color: "rgba(255,255,255,0.6)", fontSize: "11px",
                fontWeight: 700, letterSpacing: "0.15em", marginBottom: 6,
              }}>
                {cat.tag}
              </p>
              <h3 style={{
                color: "#fff", fontSize: "2rem", fontWeight: 900,
                textTransform: "uppercase", letterSpacing: "0.05em",
                fontFamily: "'Arial Black', sans-serif", marginBottom: 14,
              }}>
                {cat.label}
              </h3>
              <span style={{
                display: "inline-block",
                borderBottom: "2px solid #fff",
                color: "#fff", fontSize: "12px",
                fontWeight: 700, letterSpacing: "0.1em",
                paddingBottom: 2,
                transition: "color 0.2s, border-color 0.2s",
              }}>
                SHOP NOW →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// ── FITS SECTION ──────────────────────────────────────────────────────────────
function FitsSection() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ padding: "60px 24px", background: "#f7f5f0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{
            fontSize: "11px", fontWeight: 800, letterSpacing: "0.2em",
            color: "#E63027", textTransform: "uppercase", marginBottom: 8,
          }}>FIND YOUR</p>
          <h2 style={{
            fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
            textTransform: "uppercase", letterSpacing: "-0.02em",
            fontFamily: "'Arial Black', sans-serif",
          }}>Perfect Fit</h2>
        </div>

        {/* Fit tabs */}
        <div style={{
          display: "flex", gap: 8, justifyContent: "center",
          marginBottom: 36, flexWrap: "wrap",
        }}>
          {fits.map((f, i) => (
            <button key={f.name} onClick={() => setActive(i)} style={{
              padding: "10px 20px", border: "none", cursor: "pointer",
              fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em",
              textTransform: "uppercase",
              background: active === i ? "#111" : "#fff",
              color: active === i ? "#fff" : "#111",
              transition: "all 0.2s",
            }}>
              {f.name}
            </button>
          ))}
        </div>

        {/* Active fit display */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 40, alignItems: "center", maxWidth: 800, margin: "0 auto",
        }}>
          <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
            <img
              key={active}
              src={fits[active].img}
              alt={fits[active].name}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                animation: "fadeIn 0.4s ease",
              }}
            />
          </div>
          <div>
            <h3 style={{
              fontSize: "2.5rem", fontWeight: 900, textTransform: "uppercase",
              letterSpacing: "-0.02em", fontFamily: "'Arial Black', sans-serif",
              marginBottom: 16, lineHeight: 1,
            }}>
              {fits[active].name}
            </h3>
            <p style={{
              fontSize: "16px", color: "#555", lineHeight: 1.7, marginBottom: 32,
            }}>
              {fits[active].desc}
            </p>
            <a href="#fits" style={{
              display: "inline-block", background: "#111", color: "#fff",
              padding: "14px 32px", fontSize: "12px", fontWeight: 800,
              letterSpacing: "0.12em", textTransform: "uppercase",
              textDecoration: "none",
            }}>
              Shop This Fit
            </a>
          </div>
        </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: scale(1.03); } to { opacity: 1; transform: scale(1); } }`}</style>
    </section>
  );
}

// ── SALE BANNER ───────────────────────────────────────────────────────────────
function SaleBanner() {
  return (
    <section id="sale" style={{
      background: "#E63027", padding: "80px 24px",
      display: "flex", flexDirection: "column",
      alignItems: "center", textAlign: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background big text */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        fontSize: "clamp(6rem, 20vw, 16rem)", fontWeight: 900,
        color: "rgba(255,255,255,0.07)",
        fontFamily: "'Arial Black', sans-serif",
        whiteSpace: "nowrap", letterSpacing: "-0.04em",
        userSelect: "none",
      }}>
        EOSS
      </div>
      <p style={{
        color: "rgba(255,255,255,0.8)", fontSize: "12px",
        fontWeight: 800, letterSpacing: "0.2em", marginBottom: 16,
        position: "relative",
      }}>
        END OF SEASON SALE
      </p>
      <h2 style={{
        color: "#fff", fontSize: "clamp(3rem, 8vw, 7rem)",
        fontWeight: 900, letterSpacing: "-0.03em",
        fontFamily: "'Arial Black', sans-serif",
        lineHeight: 1, marginBottom: 16, position: "relative",
      }}>
        40–60% OFF
      </h2>
      <p style={{
        color: "rgba(255,255,255,0.85)", fontSize: "16px",
        marginBottom: 36, position: "relative",
      }}>
        On Men's, Women's, Footwear & Accessories
      </p>
      <a href="#sale" style={{
        display: "inline-block", background: "#fff", color: "#E63027",
        padding: "16px 40px", fontSize: "13px", fontWeight: 900,
        letterSpacing: "0.12em", textTransform: "uppercase",
        textDecoration: "none", position: "relative",
        transition: "transform 0.15s",
      }}
        onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
        onMouseLeave={e => e.target.style.transform = "scale(1)"}
      >
        Shop the Sale
      </a>
    </section>
  );
}

// ── SUSTAINABILITY STRIP ──────────────────────────────────────────────────────
function SustainabilityStrip() {
  const items = [
    { icon: "♻", text: "100% Sustainable Cotton by 2025" },
    { icon: "💧", text: "Water<Less® Technology" },
    { icon: "🌍", text: "Net-Zero emissions goal by 2050" },
  ];
  return (
    <section style={{
      background: "#1a2e1a", color: "#fff",
      padding: "40px 24px",
    }}>
      <div style={{
        display: "flex", justifyContent: "center",
        gap: "clamp(24px, 6vw, 80px)", flexWrap: "wrap",
        maxWidth: 1000, margin: "0 auto",
      }}>
        {items.map((item) => (
          <div key={item.text} style={{
            display: "flex", alignItems: "center", gap: 12,
            minWidth: 220,
          }}>
            <span style={{ fontSize: "22px" }}>{item.icon}</span>
            <p style={{ fontSize: "13px", fontWeight: 600, lineHeight: 1.5, color: "rgba(255,255,255,0.85)" }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#111", color: "#fff", padding: "60px 24px 32px" }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 40, marginBottom: 48,
      }}>
        {/* Brand */}
        <div style={{ gridColumn: "span 1" }}>
          <div style={{
            fontSize: "2.2rem", fontWeight: 900, letterSpacing: "-0.02em",
            fontFamily: "'Arial Black', sans-serif", marginBottom: 12,
            color: "#E63027",
          }}>
            LEVI'S®
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 20 }}>
            Original jeans since 1853.<br />India's favourite denim brand.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {["Instagram", "Facebook", "Twitter"].map(s => (
              <a key={s} href="#" style={{
                width: 36, height: 36, borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "11px", color: "rgba(255,255,255,0.6)",
                textDecoration: "none", transition: "border-color 0.2s",
              }}>
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Link groups */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <h4 style={{
              fontSize: "11px", fontWeight: 800, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.4)",
              marginBottom: 16,
            }}>
              {group}
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {links.map(l => (
                <li key={l} style={{ marginBottom: 10 }}>
                  <a href="#" style={{
                    color: "rgba(255,255,255,0.75)", fontSize: "13px",
                    textDecoration: "none", transition: "color 0.2s",
                  }}
                    onMouseEnter={e => e.target.style.color = "#fff"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.75)"}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div>
          <h4 style={{
            fontSize: "11px", fontWeight: 800, letterSpacing: "0.15em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16,
          }}>
            Stay in the Loop
          </h4>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginBottom: 16, lineHeight: 1.6 }}>
            Early access to sales, new drops and exclusive offers.
          </p>
          <div style={{ display: "flex", gap: 0 }}>
            <input
              type="email"
              placeholder="Your email"
              style={{
                flex: 1, background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#fff", padding: "10px 14px",
                fontSize: "13px", outline: "none",
                borderRight: "none",
              }}
            />
            <button style={{
              background: "#E63027", color: "#fff", border: "none",
              padding: "10px 16px", fontSize: "12px", fontWeight: 800,
              cursor: "pointer", whiteSpace: "nowrap",
              letterSpacing: "0.05em",
            }}>
              JOIN
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.1)",
        paddingTop: 24,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 12,
      }}>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>
          © 2026 Levi Strauss & Co. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(l => (
            <a key={l} href="#" style={{
              fontSize: "12px", color: "rgba(255,255,255,0.3)",
              textDecoration: "none",
            }}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
export default function LevisHome() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", margin: 0, padding: 0 }}>
      <Navbar />
      <AnnouncementBar />
      <Hero />
      <OfferTicker />
      <CategoryGrid />
      <FitsSection />
      <SaleBanner />
      <SustainabilityStrip />
      <Footer />
    </div>
  );
}