/**
 * Mockups de interface desenhados em código (sem imagens externas).
 * Todos os números são dados dimostrativi, apenas ilustrativos.
 */

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function Dot({ className = "" }: { className?: string }) {
  return <span className={cx("w-2 h-2 rounded-full", className)} />;
}

function Pill({
  children,
  tone = "lime",
}: {
  children: React.ReactNode;
  tone?: "lime" | "dark" | "paper";
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-medium leading-none",
        tone === "lime" && "bg-lime text-ink",
        tone === "dark" && "bg-ink text-white",
        tone === "paper" && "bg-paper text-ink",
      )}>
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- HERO */

export function DashboardMock() {
  return (
    <div className="bg-white rounded-[18px] overflow-hidden text-ink select-none">
      <div className="flex items-center justify-between px-5 h-11 border-b border-line">
        <div className="flex items-center gap-1.5">
          <Dot className="bg-line" />
          <Dot className="bg-line" />
          <Dot className="bg-line" />
        </div>
        <span className="text-[11px] text-ink/50 max-sm:hidden">webfast · performance</span>
        <Pill tone="paper">Ultimi 90 giorni</Pill>
      </div>

      <div className="grid grid-cols-3 gap-2 md:gap-3 p-3 md:p-5">
        {[
          { k: "Lead qualificati", s: "Lead", v: "+128%", d: "vs. periodo prec.", dark: false },
          { k: "ROAS campagne", s: "ROAS", v: "4,8x", d: "Google + Meta Ads", dark: true },
          { k: "Traffico organico", s: "Traffico", v: "+212%", d: "SEO locale", dark: false },
        ].map((t) => (
          <div
            key={t.k}
            className={cx(
              "rounded-xl p-2.5 md:p-4",
              t.dark ? "bg-forest text-white" : "bg-paper",
            )}>
            <div className={cx("text-[10px] md:text-[11px]", t.dark ? "text-white/60" : "text-ink/55")}>
              <span className="md:hidden">{t.s}</span>
              <span className="hidden md:inline">{t.k}</span>
            </div>
            <div className="text-xl md:text-[32px] leading-none tracking-[-0.04em] mt-2">{t.v}</div>
            <div className={cx("text-[10px] mt-2 hidden md:block", t.dark ? "text-lime" : "text-ink/45")}>{t.d}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-[1.6fr_1fr] gap-3 px-4 md:px-5 pb-4 md:pb-5">
        <div className="rounded-xl border border-line p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium">Richieste dal sito</span>
            <span className="flex items-center gap-3 text-[10px] text-ink/50">
              <span className="flex items-center gap-1"><Dot className="bg-ink w-1.5 h-1.5" />Organico</span>
              <span className="flex items-center gap-1"><Dot className="bg-lime w-1.5 h-1.5" />Ads</span>
            </span>
          </div>
          <svg viewBox="0 0 400 130" className="w-full h-auto" role="img" aria-label="Grafico crescita richieste">
            <defs>
              <linearGradient id="limeFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#22B8CF" stopOpacity=".55" />
                <stop offset="1" stopColor="#22B8CF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 55, 90].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#e4e6e2" strokeDasharray="3 5" />
            ))}
            <path d="M0 108 C40 104 60 96 95 90 S160 70 200 62 S280 38 320 28 S380 12 400 8 V130 H0Z" fill="url(#limeFill)" />
            <path d="M0 108 C40 104 60 96 95 90 S160 70 200 62 S280 38 320 28 S380 12 400 8" fill="none" stroke="#1296AD" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M0 118 C50 116 80 112 120 106 S200 96 250 86 S340 72 400 60" fill="none" stroke="#0e1411" strokeWidth="2" strokeLinecap="round" />
            <circle cx="320" cy="28" r="5" fill="#0e1411" />
            <circle cx="320" cy="28" r="9" fill="none" stroke="#0e1411" strokeOpacity=".2" />
          </svg>
        </div>

        <div className="rounded-xl border border-line p-4 hidden md:block">
          <span className="text-xs font-medium">Canali</span>
          <ul className="mt-3 space-y-3">
            {[
              ["Google Ads", 78],
              ["Meta Ads", 64],
              ["SEO", 86],
              ["Social", 52],
            ].map(([n, v]) => (
              <li key={n}>
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span>{n}</span>
                  <span className="text-ink/50">{v}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-paper overflow-hidden">
                  <div className="h-full rounded-full bg-ink" style={{ width: `${v}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function RankCard() {
  return (
    <div className="bg-white rounded-2xl p-4 w-[240px] shadow-float border border-line text-ink">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] uppercase tracking-[0.12em] text-ink/50">Posizionamento Google</span>
      </div>
      <ul className="divide-y divide-line">
        {[
          ["web agency milano", "1", "+4"],
          ["sito e-commerce milano", "2", "+7"],
          ["consulenza seo locale", "3", "+11"],
        ].map(([kw, pos, up]) => (
          <li key={kw} className="flex items-center justify-between py-2.5 gap-3">
            <span className="text-[13px] truncate">{kw}</span>
            <span className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-ink/45">↑{up}</span>
              <span className="w-6 h-6 rounded-full bg-ink text-lime text-[11px] grid place-items-center">{pos}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LeadCard() {
  return (
    <div className="bg-white rounded-2xl p-4 w-[236px] shadow-float border border-line text-ink">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] uppercase tracking-[0.12em] text-ink/50">Nuovo lead</span>
        <Pill>Qualificato</Pill>
      </div>
      <div className="text-[15px] tracking-[-0.02em]">Studio Ferri & Associati</div>
      <div className="text-xs text-ink/50 mt-0.5">Richiesta preventivo sito web</div>
      <div className="mt-3 pt-3 border-t border-line flex items-center justify-between text-[11px]">
        <span className="text-ink/50">Fonte</span>
        <span className="flex items-center gap-1.5"><Dot className="bg-lime border border-ink/30 w-2 h-2" />Google Ads</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- BENTO */

export function WebMock() {
  return (
    <div className="bg-white rounded-xl border border-line shadow-float overflow-hidden text-ink w-full">
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-line bg-paper">
        <Dot className="bg-ink/15 w-1.5 h-1.5" /><Dot className="bg-ink/15 w-1.5 h-1.5" /><Dot className="bg-ink/15 w-1.5 h-1.5" />
        <span className="ml-2 h-3.5 flex-1 rounded-full bg-white border border-line text-[8px] text-ink/40 px-2 leading-[13px]">tuosito.it</span>
      </div>
      <div className="p-4 space-y-2.5">
        <div className="h-2.5 w-3/4 rounded bg-ink" />
        <div className="h-2.5 w-1/2 rounded bg-ink" />
        <div className="h-1.5 w-5/6 rounded bg-ink/15 mt-3" />
        <div className="h-1.5 w-2/3 rounded bg-ink/15" />
        <div className="h-6 w-20 rounded-full bg-lime mt-3" />
        <div className="grid grid-cols-3 gap-2 pt-3">
          {["98", "100", "100"].map((n, i) => (
            <div key={i} className="rounded-lg bg-forest text-lime text-center py-2">
              <div className="text-sm leading-none">{n}</div>
              <div className="text-[7px] text-white/50 mt-1">{["Perf.", "SEO", "A11y"][i]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BarsMock() {
  const bars = [32, 46, 40, 62, 74, 92];
  return (
    <div className="bg-white rounded-xl border border-line shadow-float p-4 text-ink w-full">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[10px] text-ink/50">Costo per lead</div>
          <div className="text-2xl tracking-[-0.04em] leading-none mt-1">-42%</div>
        </div>
        <Pill>Ottimizzato</Pill>
      </div>
      <div className="flex items-end gap-1.5 h-20 mt-4">
        {bars.map((h, i) => (
          <div
            key={i}
            className={cx("flex-1 rounded-md", i === bars.length - 1 ? "bg-lime" : "bg-ink/10")}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function RoadmapMock() {
  return (
    <div className="bg-white rounded-xl border border-line shadow-float p-4 text-ink w-full">
      {[
        ["Analisi mercato", true],
        ["Strategia canali", true],
        ["Lancio campagne", false],
      ].map(([t, done], i) => (
        <div key={String(t)} className={cx("flex items-center gap-3 py-2", i > 0 && "border-t border-line")}>
          <span
            className={cx(
              "w-5 h-5 rounded-full grid place-items-center text-[10px] shrink-0",
              done ? "bg-ink text-lime" : "bg-lime border border-ink/30",
            )}>
            {done ? "✓" : ""}
          </span>
          <span className="text-xs">{t}</span>
        </div>
      ))}
    </div>
  );
}

export function SocialMock() {
  return (
    <div className="flex gap-2 w-full">
      {[
        { c: "bg-forest", t: "text-lime", l: "Reel", n: "12,4k" },
        { c: "bg-lime", t: "text-ink", l: "Post", n: "8,1k" },
        { c: "bg-white border border-line", t: "text-ink", l: "Story", n: "5,6k" },
      ].map((p, i) => (
        <div
          key={p.l}
          className={cx("flex-1 aspect-[3/4] rounded-xl p-2.5 flex flex-col justify-between shadow-float", p.c, p.t, i === 1 && "-translate-y-2")}>
          <span className="text-[9px] opacity-70">{p.l}</span>
          <div>
            <div className="text-base leading-none tracking-[-0.03em]">{p.n}</div>
            <div className="text-[8px] opacity-60 mt-1">interazioni</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- SERVICES VISUALS */

function Frame({ title, badge, children }: { title: string; badge?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl text-ink overflow-hidden shadow-float">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 h-12 border-b border-line">
        <span className="text-xs font-medium truncate min-w-0">{title}</span>
        {badge && <Pill tone="paper">{badge}</Pill>}
      </div>
      <div className="p-3.5 sm:p-5">{children}</div>
    </div>
  );
}

function SiteVisual() {
  return (
    <Frame title="Nuovo sito · homepage" badge="Responsive">
      <div className="grid grid-cols-1 min-[420px]:grid-cols-[1.4fr_1fr] gap-3 sm:gap-4">
        <div className="rounded-xl bg-paper p-4 space-y-2.5">
          <div className="h-3 w-4/5 rounded bg-ink" />
          <div className="h-3 w-3/5 rounded bg-ink" />
          <div className="h-1.5 w-full rounded bg-ink/15 mt-3" />
          <div className="h-1.5 w-5/6 rounded bg-ink/15" />
          <div className="flex gap-2 pt-3">
            <div className="h-7 w-20 rounded-full bg-ink" />
            <div className="h-7 w-16 rounded-full bg-white border border-line" />
          </div>
        </div>
        <div className="rounded-xl bg-forest p-4 text-white min-w-0">
          <div className="text-[10px] text-white/55">Core Web Vitals</div>
          {[
            ["LCP", "1,2s"],
            ["CLS", "0,01"],
            ["INP", "84ms"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between mt-3 text-xs">
              <span className="text-white/70">{k}</span>
              <span className="text-lime">{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap min-[420px]:grid min-[420px]:grid-cols-3 gap-2 sm:gap-3 mt-3 sm:mt-4">
        {["Mobile first", "CMS semplice", "E-commerce"].map((t) => (
          <div key={t} className="rounded-lg border border-line px-3 py-2.5 text-[11px] flex items-center gap-2 min-w-0">
            <Dot className="bg-lime border border-ink/30 w-2 h-2 shrink-0" />{t}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function SocialVisual() {
  const days = ["L", "M", "M", "G", "V", "S", "D"];
  const posts: Record<number, string> = { 0: "bg-forest", 2: "bg-lime", 3: "bg-ink", 4: "bg-lime", 6: "bg-forest" };
  return (
    <Frame title="Piano editoriale · Settimana 12" badge="Instagram · LinkedIn">
      <div className="grid grid-cols-7 gap-2">
        {days.map((d, i) => (
          <div key={i} className="text-center">
            <div className="text-[10px] text-ink/45 mb-2">{d}</div>
            <div className={cx("aspect-[3/4] rounded-lg", posts[i] ?? "bg-paper border border-dashed border-ink/15")} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5">
        {[
          ["Copertura", "+86%"],
          ["Interazioni", "+3,2x"],
          ["Follower", "+1,4k"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-paper p-3">
            <div className="text-[10px] text-ink/50">{k}</div>
            <div className="text-xl tracking-[-0.04em] mt-1 leading-none">{v}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function AdsVisual() {
  const rows = [
    ["Search · Brand", "Google", "3,9%", "6,1x"],
    ["Remarketing", "Meta", "2,4%", "4,7x"],
    ["Lead generation", "Meta", "5,2%", "3,8x"],
    ["YouTube · Awareness", "Google", "1,1%", "2,2x"],
  ];
  return (
    <Frame title="Campagne attive" badge="Aggiornato oggi">
      <div className="grid grid-cols-[1.6fr_.7fr_.6fr_.6fr] text-[10px] text-ink/45 pb-2 border-b border-line">
        <span>Campagna</span><span>Canale</span><span>CTR</span><span className="text-right">ROAS</span>
      </div>
      {rows.map(([n, c, ctr, roas], i) => (
        <div key={n} className="grid grid-cols-[1.6fr_.7fr_.6fr_.6fr] items-center text-xs py-3 border-b border-line last:border-0">
          <span>{n}</span>
          <span className="text-ink/55">{c}</span>
          <span>{ctr}</span>
          <span className="text-right"><Pill tone={i === 0 ? "lime" : "paper"}>{roas}</Pill></span>
        </div>
      ))}
    </Frame>
  );
}

function SeoVisual() {
  return (
    <Frame title="Ricerca Google · «web agency milano»" badge="SEO locale">
      <div className="space-y-4">
        {[
          { u: "tuosito.it", t: "Web Agency a Milano · Siti, SEO e Advertising", pos: 1, hl: true },
          { u: "concorrente-a.it", t: "Agenzia digitale · Servizi e portfolio", pos: 2 },
          { u: "concorrente-b.it", t: "Marketing e comunicazione per PMI", pos: 3 },
        ].map((r) => (
          <div
            key={r.u}
            className={cx("flex gap-3 rounded-xl p-3", r.hl ? "bg-lime-tint border border-lime" : "opacity-55")}>
            <span className={cx("w-6 h-6 rounded-full text-[11px] grid place-items-center shrink-0", r.hl ? "bg-ink text-lime" : "bg-paper")}>{r.pos}</span>
            <div className="min-w-0">
              <div className="text-[11px] text-ink/55">{r.u}</div>
              <div className="text-[13px] tracking-[-0.01em] truncate">{r.t}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4 text-[11px] text-ink/55">
        <Dot className="bg-lime border border-ink/30 w-2 h-2" />
        Scheda Google Business ottimizzata · recensioni 4,9
      </div>
    </Frame>
  );
}

export function ServiceVisual({ index }: { index: number }) {
  return [<SiteVisual key="s" />, <SocialVisual key="so" />, <AdsVisual key="a" />, <SeoVisual key="se" />][index];
}
