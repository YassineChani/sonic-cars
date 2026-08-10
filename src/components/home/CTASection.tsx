import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-r from-red-950/80 via-black to-zinc-950 border-t border-red-500/20">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* ── Fully centered content block ── */}
        <div
          className="w-full max-w-4xl flex flex-col items-center"
          style={{ textAlign: "center", margin: "0 auto" }}
        >
          {/* Small label */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="divider-red" />
            <span className="text-red-500 font-semibold text-xs uppercase tracking-widest">
              Prêt à partir ?
            </span>
            <div className="divider-red" />
          </div>

          {/* Main heading */}
          <h2
            className="text-4xl md:text-6xl font-black text-white mb-8"
            style={{ fontFamily: "var(--font-outfit)", textAlign: "center" }}
          >
            Reservez Votre Véhicule Dès{" "}
            <span className="text-red-500">Aujourd'hui</span>
          </h2>

          {/* Sub-paragraph */}
          <p
            className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl font-light leading-relaxed"
            style={{ textAlign: "center" }}
          >
            Profitez de tarifs avantageux et d'une expérience de conduite premium à Oujda et Tanger.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full">
            <Link href="/reservation" className="btn-primary text-base px-8 py-4 w-full sm:w-auto">
              Réserver Maintenant
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://wa.me/212661382653"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-base px-8 py-4 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} className="text-green-500" />
              Réserver sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
