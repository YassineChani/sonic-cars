import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";

const locations = [
  {
    city: "Oujda",
    address: "123 Avenue Mohammed V, Center Ville, Oujda",
    phone: "+212 661 38 26 53",
    email: "oujda@soniccars.ma",
    hours: "08:00 - 20:00 (7j/7)",
    description: "Service en centre-ville et livraison disponible à l'Aéroport Oujda Angads.",
  },
  {
    city: "Tanger",
    address: "456 Boulevard Mohammed VI, Malabata, Tanger",
    phone: "+212 664 63 71 71",
    email: "tanger@soniccars.ma",
    hours: "08:00 - 20:00 (7j/7)",
    description: "Service côte & centre-ville, livraison disponible à l'Aéroport Tanger Ibn Battouta.",
  },
];

export function LocationsSection() {
  return (
    <section className="section-padding bg-zinc-950 border-t border-b border-white/5">
      <div className="container-custom">

        {/* ── Section header — fully centered ── */}
        <div
          className="w-full max-w-3xl flex flex-col items-center"
          style={{ textAlign: "center", margin: "0 auto 5rem auto" }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="divider-red" />
            <span className="text-red-500 text-sm font-semibold uppercase tracking-widest">
              Présence Nationale
            </span>
            <div className="divider-red" />
          </div>

          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight"
            style={{ fontFamily: "var(--font-outfit)", textAlign: "center" }}
          >
            Nos Agences au <span className="text-red-500">Maroc</span>
          </h2>

          <p
            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl font-light"
            style={{ textAlign: "center" }}
          >
            Retrouvez-nous dans nos agences principales à Oujda et Tanger.
          </p>
        </div>

        {/* ── Cards grid — centered, consistent gap ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto w-full">
          {locations.map((loc) => (
            <div
              key={loc.city}
              className="card-dark group overflow-hidden flex flex-col justify-between"
            >
              {/* Card body — consistent 2.5rem padding */}
              <div style={{ padding: "2.5rem" }}>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-red-500 font-semibold text-xs tracking-widest uppercase">
                    Agence Principale
                  </span>
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Clock size={14} className="text-red-500" />
                    {loc.hours}
                  </div>
                </div>

                {/* City name */}
                <h3
                  className="text-3xl font-black text-white mb-3"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {loc.city}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                  {loc.description}
                </p>

                {/* Contact info */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-white/70 text-sm">
                    <MapPin size={18} className="text-red-500 mt-0.5 shrink-0" />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <Phone size={18} className="text-red-500 shrink-0" />
                    <span>{loc.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <Mail size={18} className="text-red-500 shrink-0" />
                    <span>{loc.email}</span>
                  </div>
                </div>
              </div>

              {/* Card footer — actions */}
              <div className="px-10 py-6 bg-white/5 border-t border-white/5 flex items-center justify-between">
                <Link
                  href={`/voitures?city=${loc.city.toLowerCase()}`}
                  className="text-white font-medium text-sm hover:text-red-400 flex items-center gap-2 transition-colors"
                >
                  Voir les voitures à {loc.city}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href={`/reservation?city=${loc.city.toLowerCase()}`}
                  className="btn-primary text-xs px-4 py-2"
                >
                  Réserver ici
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
