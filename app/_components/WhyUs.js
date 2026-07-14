const points = [
  {
    title: "Onlayn kuzatuv",
    text: "TRACKING_ID orqali yukingiz istalgan vaqtda qayerdaligini bilasiz.",
  },
  {
    title: "Belgilangan narx",
    text: "Hisob-kitobdagi summa yakuniy — yoʻlda yashirin toʻlovlar yoʻq.",
  },
  {
    title: "Toʻliq hujjat aylanmasi",
    text: "TIR karnet, CMR, bojxona deklaratsiyasi — biz tayyorlaymiz.",
  },
  {
    title: "Shaxsiy menejer",
    text: "Bitta mutaxassis soʻrovdan yetkazibgacha javobgar boʻladi.",
  },
];

export default function WhyUs() {
  return (
    <section className="border-b border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
        <div>
          <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
            NEGA DiorCARGO
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight max-w-md">
            Yukni topshirgach, tashvishni ham topshirasiz.
          </h2>
          <p className="mt-6 text-text-dim leading-relaxed max-w-md">
            14 yildan buyon Markaziy Osiyo boʻylab yuk tashish bilan
            shugʻullanamiz. Endi bu tajriba raqamli tizimga koʻchirilgan.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {points.map((p, i) => (
            <div key={p.title} className="hud-panel p-5">
              <div className="font-mono text-xs text-magenta mb-3">
                0x{(i + 1).toString(16).toUpperCase().padStart(2, "0")}
              </div>
              <h3 className="font-display font-semibold text-lg mb-1.5">{p.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
