const quotes = [
  {
    text: "Andijondan Moskvagacha yetkazib berish har safar muddatida amalga oshadi. Kuzatuv tizimi ishonchni oshiradi.",
    name: "D. Rahimov",
    role: "Toʻqimachilik ishlab chiqaruvchisi, Andijon",
  },
  {
    text: "Bojxona hujjatlarining hammasini oʻzlari tayyorlashadi — bizga faqat yukni tayyorlab qoʻyish qoladi.",
    name: "M. Karimova",
    role: "Import-eksport kompaniyasi, Toshkent",
  },
  {
    text: "Xitoydan konteyner yetkazib berishda narx boshida kelishilgani kabi yakunda ham oʻzgarmadi.",
    name: "S. Yoʻldoshev",
    role: "Qurilish materiallari distribyutori, Samarqand",
  },
];

export default function Testimonials() {
  return (
    <section id="mijozlar" className="border-b border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
           MIJOZ.LOG
        </div>
        <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-14 max-w-xl">
          Yuk yetib borgach eshitganlarimiz.
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {quotes.map((q) => (
            <figure key={q.name} className="hud-panel p-6 flex flex-col">
              <div className="font-mono text-[10px] text-cyan mb-4">[ MSG.RECEIVED ]</div>
              <blockquote className="text-text-dim leading-relaxed flex-1 text-sm">
                {q.text}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-grid font-mono text-xs">
                <div className="text-text">{q.name}</div>
                <div className="text-text-dim mt-1">{q.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
