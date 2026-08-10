export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { PublicBookingForm } from "@/components/booking/PublicBookingForm";

export const metadata = {
  title: "Réserver une Voiture — SONIC CARS Premium",
  description: "Réservez votre voiture de location à Oujda ou Tanger. Kilométrage illimité, assurance incluse, livraison disponible.",
};

export default async function BookingPage() {
  let cars: any[] = [];
  let locations: any[] = [];

  try {
    [cars, locations] = await Promise.all([
      prisma.car.findMany({
        where: { availability: true },
        include: { location: true },
        orderBy: { brand: "asc" },
      }),
      prisma.location.findMany(),
    ]);
  } catch {
    cars = [];
    locations = [];
  }

  return (
    <div className="min-h-screen bg-zinc-950">

      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-zinc-950 border-b border-white/5">
        {/* Subtle glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/8 rounded-full blur-[120px]" />
        </div>

        <div
          className="container-custom max-w-5xl relative z-10 flex flex-col items-center"
          style={{ textAlign: "center", paddingTop: "8rem", paddingBottom: "4rem" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-400 text-xs font-bold uppercase tracking-widest">
              Réservation Rapide &amp; Sans Acompte
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-6"
            style={{ fontFamily: "var(--font-outfit)", textAlign: "center" }}
          >
            Réservez Votre{" "}
            <span className="text-red-500">Véhicule</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed mb-10"
            style={{ textAlign: "center" }}
          >
            Profitez de nos tarifs exclusifs et d&apos;un service de livraison sur-mesure à
            Oujda, Tanger et dans tout le Maroc.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/40">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Kilométrage Illimité
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Assurance Incluse
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Livraison Aéroport
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Confirmation en 30 min
            </span>
          </div>
        </div>
      </div>

      {/* ── Booking Form ──────────────────────────────────────────────────── */}
      <div className="container-custom max-w-5xl py-16 pb-32">
        <PublicBookingForm cars={cars as any} locations={locations} />
      </div>

    </div>
  );
}
