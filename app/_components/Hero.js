const nodes = [
  { label: "TOSHKENT", x: 50, y: 50 },
  { label: "SAMARQAND", x: 22, y: 30 },
  { label: "XORGʻOS", x: 82, y: 24 },
  { label: "TURKMANBOSHI", x: 16, y: 74 },
  { label: "BOKU", x: 70, y: 80 },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-grid">
      <div className="absolute inset-0 scanlines pointer-events-none" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center relative">
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan mb-7">
            <span className="w-1.5 h-1.5 bg-cyan rounded-full node-blip" />
            SYSTEM.ONLINE — TRACKING_ACTIVE
          </div>

          <h1 className="font-display font-bold text-[12vw] leading-[0.98] sm:text-6xl md:text-[4.2rem] tracking-tight text-glow">
            YUKINGIZ
            <br />
            <span className="text-cyan">RAQAMLI</span> NAZORATDA.
          </h1>

          <p className="mt-7 max-w-xl text-text-dim text-base sm:text-lg leading-relaxed">
            Avtomobil, temir yoʻl va xalqaro yuk tashish — bitta platformada
            real vaqt rejimida kuzatiladi. Har bir jonatma oʻz
            <span className="font-mono text-cyan"> TRACKING_ID</span> raqamiga
            ega.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#aloqa"
              className="bg-cyan text-void font-display font-bold tracking-wide px-6 py-3 hover:bg-text transition-colors"
            >
              SOʻROV YUBORISH
            </a>
            <a
              href="#yonalishlar"
              className="border border-grid px-6 py-3 font-mono text-sm text-text-dim hover:border-cyan hover:text-cyan transition-colors"
            >
              YOʻNALISHLAR &gt;
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-grid pt-7 font-mono">
            {[
              ["14+", "YIL_FAOLIYAT"],
              ["36", "YOʻNALISH"],
              ["2400+", "JONATMA"],
              ["99.2%", "OʻZ_VAQTIDA"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl sm:text-3xl text-cyan font-display font-bold">
                  {n}
                </div>
                <div className="text-[10px] text-text-dim tracking-wide mt-1">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* signature: radar sweep tracking map */}
        <div className="hud-panel border-glow aspect-square max-w-md mx-auto w-full p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-text-dim mb-3">
            <span>RADAR.VIEW</span>
            <span className="text-cyan flicker">● LIVE</span>
          </div>
          <div className="radar relative w-full h-[calc(100%-2rem)] border border-grid bg-panel-2">
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage:
                "repeating-radial-gradient(circle at center, transparent 0, transparent 22px, var(--grid) 23px)",
            }} />
            <div className="radar-sweep" />
            {nodes.map((n) => (
              <div
                key={n.label}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <span className="w-2 h-2 rounded-full bg-cyan node-blip" />
                <span className="font-mono text-[8px] text-text-dim whitespace-nowrap">
                  {n.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
