import { Link } from "react-router-dom";
import { Users, Maximize, BedDouble, Eye, Check, ArrowRight } from "lucide-react";
import { rooms } from "@/lib/rooms";
import { BookingWidget } from "@/components/BookingWidget";

export default function Rooms() {
  return (
    <>
      <section className="pt-36 pb-16 bg-sand">
        <div className="container-luxe text-center max-w-3xl">
          <p className="eyebrow">Accommodations</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-foreground leading-tight">Stays shaped by the sea.</h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">Thirty-eight keys, each one designed around a single principle — that the ocean should never feel far away. Choose your sanctuary below.</p>
        </div>
        <div className="container-luxe mt-10 max-w-5xl">
          <BookingWidget variant="panel" />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe space-y-20">
          {rooms.map((r, i) => (
            <article key={r.slug} className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="image-hover rounded-3xl overflow-hidden shadow-luxe aspect-[4/3]">
                <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="eyebrow">{r.view}</p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl text-foreground leading-tight">{r.name}</h2>
                <p className="mt-3 text-lg text-ocean italic font-display">{r.tagline}</p>
                <p className="mt-5 text-muted-foreground leading-relaxed">{r.description}</p>
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Stat icon={<Maximize size={16} />} label="Size" value={r.size} />
                  <Stat icon={<Users size={16} />} label="Guests" value={`Up to ${r.guests}`} />
                  <Stat icon={<BedDouble size={16} />} label="Bedding" value={r.beds} />
                  <Stat icon={<Eye size={16} />} label="View" value={r.view} />
                </div>
                <ul className="mt-7 grid grid-cols-2 gap-3">
                  {r.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-foreground/85">
                      <Check size={14} className="text-gold shrink-0" /> {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.22em]">From</p>
                    <p className="font-display text-4xl text-deep">${r.price}<span className="text-base text-muted-foreground font-sans"> / night</span></p>
                  </div>
                  <Link to="/contact" className="btn-primary">Book Now <ArrowRight size={16} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-ocean">{icon}<span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-medium">{label}</span></div>
      <p className="mt-1.5 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
