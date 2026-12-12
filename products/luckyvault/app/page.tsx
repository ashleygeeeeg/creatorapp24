"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck, Sparkles, CircleDollarSign, Spade, Dices, Clapperboard, BadgeCheck, LockKeyhole, Menu } from "lucide-react";
import { games } from "@/lib/catalog";

const icons = [Sparkles, Spade, Dices, Clapperboard];

export default function HomePage() {
  const [active, setActive] = useState<string | null>(null);
  const selected = games.find((game) => game.slug === active);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">LV</span><span>LUCKY<span className="gold">VAULT</span></span></a>
        <nav><a href="#games">Games</a><a href="#safety">Player protection</a><a href="#status">Launch status</a></nav>
        <button className="menu-button" aria-label="Open menu"><Menu size={20}/></button>
        <span className="preview-pill"><span/> MICHIGAN PREVIEW</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> THE NEXT CHAPTER IN CASINO ENTERTAINMENT</div>
          <h1>Every moment.<br/><span>More possibility.</span></h1>
          <p className="hero-lede">A premium casino experience, thoughtfully engineered around transparency, player protection, and regulatory readiness.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#games">Explore the games <ArrowRight size={17}/></a>
            <a className="text-link" href="#status">View launch status</a>
          </div>
          <div className="trust-row"><span><ShieldCheck size={16}/> Built with safety first</span><span><LockKeyhole size={15}/> Secure-by-design foundation</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative LuckyVault casino illustration">
          <div className="halo halo-one"/><div className="halo halo-two"/>
          <div className="vault-card">
            <div className="vault-top"><span>LV / 01</span><span>LUCKYVAULT</span></div>
            <div className="vault-emblem">♛</div>
            <div className="vault-word">THE VAULT</div>
            <div className="vault-sub">A NEW STANDARD OF PLAY</div>
            <div className="vault-bottom"><span>EST. 2026</span><span>PREVIEW EDITION</span></div>
          </div>
          <div className="floating-chip chip-a">♠</div><div className="floating-chip chip-b">♦</div>
        </div>
      </section>

      <section className="status-banner" id="status">
        <div className="status-icon"><ShieldCheck size={22}/></div>
        <div><strong>Michigan launch status: regulatory approval required</strong><p>LuckyVault is a product preview. Real-money play requires an eligible Michigan casino operator partner, applicable MGCB licenses and approvals, certified games, and approved geolocation. Ohio is blocked.</p></div>
        <span className="status-tag">PREVIEW ONLY</span>
      </section>

      <section className="section" id="games">
        <div className="section-heading"><div><div className="eyebrow">THE GAME COLLECTION</div><h2>Four worlds. One destination.</h2></div><span className="section-note">Planned game catalogue</span></div>
        <div className="game-grid">
          {games.map((game, index) => {
            const Icon = icons[index];
            return <article className="game-card" key={game.slug}>
              <div className={`game-art art-${index}`}><Icon size={42} strokeWidth={1.2}/><span className="art-number">0{index + 1}</span></div>
              <div className="game-info"><div className="game-meta">{game.category}<span>IN DEVELOPMENT</span></div><h3>{game.name}</h3><p>{game.description}</p><button className="details-button" onClick={() => setActive(game.slug)}>View details <ArrowRight size={15}/></button></div>
            </article>;
          })}
        </div>
      </section>

      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setActive(null)}>
        <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="game-title" onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" onClick={() => setActive(null)} aria-label="Close">×</button>
          <div className="eyebrow">GAME DEVELOPMENT STATUS</div><h2 id="game-title">{selected.name}</h2>
          <p>{selected.description}</p><div className="modal-note"><BadgeCheck size={18}/>{selected.note}</div>
          <p className="small-muted">No wagering, deposits, prizes, or withdrawals are available in this preview.</p>
        </section>
      </div>}

      <section className="safety-section" id="safety">
        <div><div className="eyebrow">PLAYER PROTECTION</div><h2>Trust is part of the experience.</h2><p>Responsible gaming, account security, transparent records, and jurisdiction controls are foundational requirements—not add-ons.</p></div>
        <div className="safety-items"><div><ShieldCheck/><span><strong>Safer play controls</strong><small>Limits, time-outs, and self-exclusion roadmap</small></span></div><div><LockKeyhole/><span><strong>Identity and account security</strong><small>Age checks, MFA, and fraud controls planned</small></span></div><div><CircleDollarSign/><span><strong>Financial integrity</strong><small>Auditable ledger architecture; no live funds</small></span></div></div>
      </section>

      <footer><a className="brand" href="#"><span className="brand-mark">LV</span><span>LUCKY<span className="gold">VAULT</span></span></a><span>© 2026 LuckyVault Casino · Michigan product preview</span><span>Not accepting wagers or deposits.</span></footer>
    </main>
  );
}
