const steps = [
  {
    n: "STEP_01",
    title: "Soʻrov yuboriladi",
    text: "Yuk turi, ogʻirligi, jonatish/yetkazish manzillari kiritiladi.",
  },
  {
    n: "STEP_02",
    title: "Marshrut hisoblanadi",
    text: "24 soat ichida transport turi, muddat va narx aniqlanadi.",
  },
  {
    n: "STEP_03",
    title: "Yuk ortiladi",
    text: "Yuk olib ketiladi, TRACKING_ID beriladi, holat kuzatiladi.",
  },
  {
    n: "STEP_04",
    title: "Yetkaziladi",
    text: "Manzilga yetkaziladi, hujjatlar qabul qiluvchiga topshiriladi.",
  },
];

export default function Process() {
  return (
    <section id="jarayon" className="border-b border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
           BAJARILISH KETMA-KETLIGI
        </div>
        <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight max-w-xl mb-14">
          Toʻrt bosqichli protokol.
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="hud-panel p-5">
              <div className="font-mono text-xs text-cyan mb-4">{s.n}</div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
