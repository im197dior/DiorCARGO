export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="font-display font-bold text-lg tracking-wider">
         Dior<span className="text-cyan">CARGO</span>
          </span>
          <p className="font-mono text-[11px] text-text-dim mt-2 max-w-xs">
            © {new Date().getFullYear()} YoʻlKargo LLC. Barcha huquqlar
            himoyalangan.
          </p>
        </div>
        <div className="flex gap-6 font-mono text-xs text-text-dim">
          <a href="#modullar" className="hover:text-cyan transition-colors">MODULLAR</a>
          <a href="#yonalishlar" className="hover:text-cyan transition-colors">YOʻNALISHLAR</a>
          <a href="#aloqa" className="hover:text-cyan transition-colors">ALOQA</a>
        </div>
      </div>
    </footer>
  );
}
