# Îngrijire Seniori RO

Platformă simplă și practică care conectează familiile cu îngrijitori verificați pentru seniori în România.

## Problema reală

România are ~4.1 milioane de persoane peste 65 de ani (19% din populație). Aproximativ 1.3 milioane locuiesc singuri. Serviciile formale de îngrijire acoperă doar ~5.7% din nevoile existente. Mulți copii au emigrat. Cererea crește rapid, oferta rămâne mică, mai ales în orașe mici și zone periurbane/rurale (Ploiești, Craiova, Galați, sudul țării etc.).

## Soluția

Un marketplace simplu:
- Familii postează nevoi (ore, tip de îngrijire)
- Îngrijitori creați profiluri verificate
- Matching local + plăți transparente
- Comision 12-15% pe tranzacție

## Cum să pornești (acțiune practică)

1. **Validare (săptămâna 1-2)**
   - Vorbește cu 20 familii dintr-un oraș țintă (ex. Ploiești sau Craiova)
   - Vorbește cu 10 potențiali îngrijitori (femei 40-60 ani cu experiență informală)
   - Confirmă prețuri acceptabile (30-45 RON/oră)

2. **MVP (săptămâna 3-4)**
   - Deploy pe Vercel
   - Adaugă 10-15 îngrijitori manual
   - Postează pe grupuri Facebook locale + OLX
   - Primele 5-10 rezervări

3. **Creștere (luna 2-3)**
   - Verificare documente (caziere, referințe)
   - Plăți prin Stripe sau Netopia
   - Extindere în 2-3 orașe

4. **Profit**
   - Comision pe oră sau abonament lunar pentru familii
   - Costuri mici: marketing local + verificări

## Tech (KISS)

Next.js 15 + Tailwind. Deploy în 2 minute pe Vercel. Fără backend complex la început – poți folosi Airtable sau Supabase mai târziu.

## Deploy

```bash
npm install
npm run build
# Vercel: conectează repo-ul
```

Făcut simplu, util, real. Nu e un robot. Rezolvă o problemă care doare.