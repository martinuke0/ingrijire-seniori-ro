import { Heart, MapPin, Shield, Clock } from "lucide-react";

const caregivers = [
  {
    id: 1,
    name: "Maria Popescu",
    city: "Ploiești",
    experience: "8 ani",
    rate: "35 RON/oră",
    skills: ["Companie", "Medicamente", "Gătit"],
  },
  {
    id: 2,
    name: "Elena Ionescu",
    city: "Craiova",
    experience: "12 ani",
    rate: "40 RON/oră",
    skills: ["Îngrijire medicală de bază", "Mobilitate"],
  },
  {
    id: 3,
    name: "Ana Dumitrescu",
    city: "Galați",
    experience: "5 ani",
    rate: "30 RON/oră",
    skills: ["Companie", "Cumpărături", "Plimbări"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="text-rose-600" />
            <span className="font-semibold text-xl">Îngrijire Seniori RO</span>
          </div>
          <button className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm">
            Înregistrează-te ca îngrijitor
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Găsește îngrijitori verificați pentru seniori
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            În România, peste 4 milioane de seniori au nevoie de sprijin, dar serviciile formale acoperă sub 6% din cerere. Noi conectăm familii cu oameni de încredere, local.
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Shield className="text-emerald-600 mb-3" />
            <h3 className="font-semibold mb-2">Verificați</h3>
            <p className="text-sm text-slate-600">Toți îngrijitorii au documente și referințe verificate.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <MapPin className="text-blue-600 mb-3" />
            <h3 className="font-semibold mb-2">Local</h3>
            <p className="text-sm text-slate-600">Focus pe orașe mici și zone cu deficit mare de servicii.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Clock className="text-amber-600 mb-3" />
            <h3 className="font-semibold mb-2">Flexibil</h3>
            <p className="text-sm text-slate-600">Ore, zile sau îngrijire pe termen lung. Tu decizi.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Îngrijitori disponibili</h2>
          <div className="space-y-4">
            {caregivers.map((c) => (
              <div key={c.id} className="bg-white p-5 rounded-xl shadow-sm flex justify-between items-center">
                <div>
                  <h3 className="font-medium">{c.name}</h3>
                  <p className="text-sm text-slate-600">{c.city} · {c.experience}</p>
                  <div className="flex gap-2 mt-2">
                    {c.skills.map((s) => (
                      <span key={s} className="text-xs bg-slate-100 px-2 py-1 rounded">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{c.rate}</p>
                  <button className="mt-2 text-sm text-rose-600">Contactează</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}