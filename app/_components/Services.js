import {
  TruckIcon,
  TrainIcon,
  GlobeIcon,
  DocIcon,
  WarehouseIcon,
  ShieldIcon,
} from "./Icons";

const modules = [
  {
    icon: TruckIcon,
    id: "MOD.01",
    title: "Avtomobil transporti",
    text: "Tent, izoterm va refrijerator yuk mashinalari — respublika boʻylab va CIS davlatlariga.",
  },
  {
    icon: TrainIcon,
    id: "MOD.02",
    title: "Temir yoʻl tashish",
    text: "Konteyner va vagon-yuk tashish, chegara terminallarida qayta ortish.",
  },
  {
    icon: GlobeIcon,
    id: "MOD.03",
    title: "Xalqaro yuk tashish",
    text: "Xitoy, Turkiya, Rossiya, Yevropa — multimodal marshrutlar.",
  },
  {
    icon: DocIcon,
    id: "MOD.04",
    title: "Ekspeditorlik",
    text: "Marshrut, hujjatlar va bojxona deklaratsiyasi — toʻliq hamrohlik.",
  },
  {
    icon: WarehouseIcon,
    id: "MOD.05",
    title: "Ombor va saqlash",
    text: "Toshkent va Samarqand omborlarida saqlash, saralash, qayta qadoqlash.",
  },
  {
    icon: ShieldIcon,
    id: "MOD.06",
    title: "Yuk sugʻurtasi",
    text: "Har bir jonatma yoʻl davomida sugʻurta qoplamasi bilan taʼminlanadi.",
  },
];

export default function Services() {
  return (
    <section id="modullar" className="border-b border-grid">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-cyan mb-3">
              // TIZIM MODULLARI
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
              Har bir tashish —<br />alohida modul.
            </h2>
          </div>
          <p className="max-w-sm text-text-dim leading-relaxed">
            Yukingiz turiga qarab kerakli modul(lar) yoqiladi — transport,
            hujjat va saqlash bir tizimda ishlaydi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-grid">
          {modules.map(({ icon: Icon, id, title, text }) => (
            <div key={id} className="group bg-void hover:bg-panel transition-colors px-6 py-8">
              <div className="flex items-start justify-between mb-6">
                <Icon className="text-text-dim group-hover:text-cyan transition-colors" />
                <span className="font-mono text-[10px] text-text-dim">{id}</span>
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
