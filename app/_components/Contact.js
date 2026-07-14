"use client";

import { useMemo, useState } from "react";
import { PinIcon, PhoneIcon, MailIcon } from "./Icons";

const fieldClass =
  "w-full bg-panel-2 border border-grid px-3.5 py-2.5 text-sm text-text placeholder:text-text-dim/50 focus:outline-none focus:border-cyan transition-colors font-mono";

const routeOptions = [
  { label: "Toshkent → Samarqand", km: 310 },
  { label: "Toshkent → Xorgʻos (Xitoy)", km: 540 },
  { label: "Andijon → Buxoro", km: 560 },
  { label: "Toshkent → Turkmanboshi", km: 870 },
  { label: "Toshkent → Moskva", km: 3100 },
  { label: "Toshkent → Istanbul", km: 4200 },
];

const serviceOptions = [
  { label: "Avtomobil transporti", factor: 1 },
  { label: "Temir yoʻl tashish", factor: 0.8 },
  { label: "Xalqaro yuk tashish", factor: 1.6 },
  { label: "Ekspeditorlik xizmatlari", factor: 0.55 },
  { label: "Ombor va saqlash", factor: 0.35 },
  { label: "Yuk sugʻurtasi", factor: 0.12 },
];

function formatSom(n) {
  return n.toLocaleString("de-DE").replace(/\./g, " ");
}

function genOrderId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `UZ-${n}`;
}

export default function Order() {
  const [service, setService] = useState(serviceOptions[0].label);
  const [route, setRoute] = useState(routeOptions[0].label);
  const [weight, setWeight] = useState(500);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);

  const price = useMemo(() => {
    const r = routeOptions.find((o) => o.label === route);
    const s = serviceOptions.find((o) => o.label === service);
    const w = Number(weight) || 0;
    const raw = (r.km * 420 + w * 260) * s.factor;
    return Math.max(150000, Math.round(raw / 1000) * 1000);
  }, [service, route, weight]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !phone) return;
    setOrder({
      id: genOrderId(),
      service,
      route,
      weight,
      price,
      name,
      phone,
    });
  }

  function newOrder() {
    setOrder(null);
  }

  return (
    <section id="aloqa" className="border-t border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
        <div>
          <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
            BUYURTMA TIZIMI
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-6">
            Buyurtma bering — narx darhol.
          </h2>
          <p className="text-text-dim leading-relaxed mb-10 max-w-sm">
            Xizmat va yoʻnalishni tanlang, tizim taxminiy narxni hisoblab
            beradi. Tasdiqlangach, buyurtma raqami va menejer aloqaga
            chiqadi.
          </p>

          <div className="space-y-5 font-mono text-sm">
            <div className="flex items-start gap-3">
              <PhoneIcon className="text-cyan shrink-0 mt-0.5" />
              <div>
                <div>+998 97 743 02 05</div>
                <div className="text-text-dim text-xs mt-0.5">Dush–Shan, 08:00–20:00</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MailIcon className="text-cyan shrink-0 mt-0.5" />
              <div>yuk@dior-cargo.uz</div>
            </div>
            <div className="flex items-start gap-3">
              <PinIcon className="text-cyan shrink-0 mt-0.5" />
              <div className="text-text-dim">
                Toshkent sh., Chilonzor tumani,
                <br />
                Bunyodkor shoh koʻchasi, 12-uy
              </div>
            </div>
          </div>
        </div>

        {order ? (
          <div className="hud-panel border-glow p-6 sm:p-8 font-mono">
            <div className="flex items-center gap-2 text-cyan text-xs tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan node-blip" />
              BUYURTMA_QABUL_QILINDI
            </div>

            <div className="text-3xl sm:text-4xl font-display font-bold text-glow mb-6">
              {order.id}
            </div>

            <dl className="space-y-3 text-sm border-t border-grid pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-text-dim">XIZMAT</dt>
                <dd className="text-right">{order.service}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-dim">YOʻNALISH</dt>
                <dd className="text-right">{order.route}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-dim">OGʻIRLIK</dt>
                <dd className="text-right">{order.weight} kg</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-dim">MIJOZ</dt>
                <dd className="text-right">{order.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-dim">TELEFON</dt>
                <dd className="text-right">{order.phone}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-grid pt-3 text-base">
                <dt className="text-cyan">TAXMINIY NARX</dt>
                <dd className="text-right text-cyan">{formatSom(order.price)} soʻm</dd>
              </div>
            </dl>

            <p className="text-text-dim text-xs mt-6 leading-relaxed">
              STATUS: <span className="text-amber">KUTILMOQDA</span> — menejer
              24 soat ichida {order.phone} raqamiga qoʻngʻiroq qiladi va
              yakuniy narxni tasdiqlaydi.
            </p>

            <button
              onClick={newOrder}
              className="mt-7 border border-cyan/60 text-cyan text-xs tracking-wide px-5 py-2.5 hover:bg-cyan hover:text-void transition-colors"
            >
              [ YANGI_BUYURTMA ]
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="hud-panel p-6 grid sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-mono text-[11px] text-cyan">XIZMAT_TURI</span>
              <select
                className={fieldClass}
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {serviceOptions.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-mono text-[11px] text-cyan">YOʻNALISH</span>
              <select
                className={fieldClass}
                value={route}
                onChange={(e) => setRoute(e.target.value)}
              >
                {routeOptions.map((r) => (
                  <option key={r.label} value={r.label}>
                    {r.label} — {r.km} km
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-cyan">OGʻIRLIK (kg)</span>
              <input
                className={fieldClass}
                type="number"
                min="1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-cyan">TELEFON</span>
              <input
                required
                className={fieldClass}
                type="tel"
                placeholder="+998 __ ___ __ __"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-mono text-[11px] text-cyan">ISM_FAMILIYA</span>
              <input
                required
                className={fieldClass}
                type="text"
                placeholder="Ism Familiya"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <div className="sm:col-span-2 flex items-center justify-between gap-4 border-t border-grid pt-5 mt-1">
              <div>
                <div className="font-mono text-[11px] text-text-dim">TAXMINIY NARX</div>
                <div className="font-display font-bold text-2xl text-cyan text-glow">
                  {formatSom(price)} soʻm
                </div>
              </div>
              <button
                type="submit"
                className="bg-cyan text-void font-display font-bold tracking-wide px-6 py-3 hover:bg-text transition-colors shrink-0"
              >
                BUYURTMA BERISH
              </button>
            </div>
          </form>
        )}
        
        <form onSubmit={handleSubmit} className="hud-panel p-6 grid sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1.5 sm:col-span-1">
            <span className="font-mono text-[11px] text-cyan">ISM_FAMILIYA</span>
            <input required className={fieldClass} type="text" placeholder="Ism Familiya" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] text-cyan">TELEFON</span>
            <input required className={fieldClass} type="tel" placeholder="+998 __ ___ __ __" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] text-cyan">FROM</span>
            <input className={fieldClass} type="text" placeholder="masalan, Toshkent" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] text-cyan">TO</span>
            <input className={fieldClass} type="text" placeholder="masalan, Samarqand" />
          </label>
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="font-mono text-[11px] text-cyan">YUK_TAFSILOTI</span>
            <textarea
              className={fieldClass}
              rows={4}
              placeholder="Yuk turi, ogʻirligi, hajmi va boshqa tafsilotlar"
            />
          </label>

          <div className="sm:col-span-2 flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="bg-cyan text-void font-display font-bold tracking-wide px-6 py-3 hover:bg-text transition-colors"
            >
              SOʻROVNI YUBORISH
            </button>
            
          </div>
        </form>
      </div>
    </section>
  );
}


  