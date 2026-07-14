const routes = [
  { from: "TOSHKENT", to: "SAMARQAND", dist: "310KM", time: "1D", mode: "AVTO" },
  { from: "TOSHKENT", to: "XORGʻOS_CN", dist: "540KM", time: "2-3D", mode: "AVTO/RAIL" },
  { from: "TOSHKENT", to: "MOSKVA", dist: "3100KM", time: "6-8D", mode: "AVTO" },
  { from: "ANDIJON", to: "BUXORO", dist: "560KM", time: "2D", mode: "AVTO" },
  { from: "TOSHKENT", to: "TURKMANBOSHI", dist: "870KM", time: "3D", mode: "RAIL+PORT" },
  { from: "TOSHKENT", to: "ISTANBUL", dist: "4200KM", time: "9-11D", mode: "MULTIMODAL" },
];

export default function Routes() {
  return (
    <section id="yonalishlar" className="border-b border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
               FAOL YOʻNALISHLAR REESTRI
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
              route_log.dat
            </h2>
          </div>
          <p className="max-w-sm text-text-dim leading-relaxed">
            Roʻyxatda yoʻq manzilmi? Baribir hisoblab beramiz — soʻrov
            yuboring.
          </p>
        </div>

        <div className="hud-panel overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-5 py-3 font-mono text-[11px] tracking-widest text-cyan border-b border-grid">
              <span>FROM</span>
              <span>TO</span>
              <span>DIST</span>
              <span>ETA</span>
              <span>MODE</span>
            </div>
            {routes.map((r) => (
              <div
                key={r.from + r.to}
                className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-5 py-4 border-b border-grid last:border-b-0 font-mono text-sm hover:bg-panel-2 transition-colors"
              >
                <span>{r.from}</span>
                <span className="text-text-dim">
                  <span className="text-cyan">→</span> {r.to}
                </span>
                <span className="text-text-dim">{r.dist}</span>
                <span className="text-text-dim">{r.time}</span>
                <span className="text-magenta">{r.mode}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
