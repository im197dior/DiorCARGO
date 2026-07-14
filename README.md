# CARGO-OS — YoʻlKargo kiber-logistika sayti

Next.js (App Router) + JavaScript + Tailwind CSS v4 asosida qurilgan, kiber/HUD uslubidagi transport-logistika sayti.

## Ishga tushirish

```bash
npm install
npm run dev
```

http://localhost:3000 manzilini oching.

## Production build

```bash
npm run build
npm start
```

## Tuzilma

- `app/layout.js` — shriftlar: Orbitron (sarlavha), Rajdhani (matn), JetBrains Mono (HUD/data)
- `app/globals.css` — void/neon rang tokenlari, grid fon, radar-sweep va scanline animatsiyalari
- `app/_components/` — Header, Hero (radar signature), Services, Process, Routes, WhyUs, Testimonials, Contact, Footer

## Eslatma

Aloqa formasi demo rejimida (backendga ulanmagan). `app/_components/Contact.js` dagi `handleSubmit`ni oʻz API/emailingizga ulang.
