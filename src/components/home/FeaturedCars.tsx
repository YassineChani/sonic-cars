import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CarCard } from "@/components/cars/CarCard";
import { CarWithDetails } from "@/types";

interface FeaturedCarsProps {
  cars: CarWithDetails[];
}

export function FeaturedCars({ cars }: FeaturedCarsProps) {
  return (
    <section className="section-padding">
      <div className="container-custom">

        {/* ── Section header — fully centered, consistent with WhyUs/HowItWorks ── */}
        <div
          className="w-full max-w-3xl flex flex-col items-center"
          style={{ textAlign: "center", margin: "0 auto 5rem auto" }}
        >
          {/* Small label */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="divider-red" />
            <span
              className="text-red-500 text-sm font-semibold uppercase tracking-widest"
              style={{ backgroundColor: "transparent" }}
            >
              Notre Flotte
            </span>
            <div className="divider-red" />
          </div>

          {/* Main heading */}
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
            style={{
              fontFamily: "var(--font-outfit)",
              textAlign: "center",
              backgroundColor: "transparent",
              marginBottom: "1.5rem",
            }}
          >
            Véhicules{" "}
            <span style={{ color: "#ef4444", backgroundColor: "transparent" }}>
              Sélectionnés
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-white/60 text-lg md:text-xl leading-relaxed font-light max-w-2xl"
            style={{
              textAlign: "center",
              backgroundColor: "transparent",
              marginBottom: "2.5rem",
            }}
          >
            Découvrez nos meilleurs véhicules disponibles à Oujda et Tanger.
          </p>

          {/* CTA Button — with bottom margin for breathing room before cards */}
          <div style={{ marginBottom: "0" }}>
            <Link
              href="/voitures"
              className="btn-outline-red"
              style={{ backgroundColor: "transparent" }}
            >
              Voir toute la flotte
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* ── Cars Grid — with top margin for clear separation from button ── */}
        {cars.length > 0 ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto w-full"
            style={{ marginTop: "3rem" }}
          >
            {cars.map((car) => (
              <CarCard key={car.id} car={car as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">
            <p>Aucun véhicule disponible pour le moment.</p>
          </div>
        )}

      </div>
    </section>
  );
}
