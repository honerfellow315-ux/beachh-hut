import { Link } from "react-router-dom";
import { ArrowRight, Waves, Utensils, Sparkles, Sun, Wind, ShieldCheck, Star, MapPin } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";
import galleryBeach from "@/assets/gallery-beach.jpg";
import galleryDining from "@/assets/gallery-dining.jpg";
import gallerySpa from "@/assets/gallery-spa.jpg";
import { BookingWidget } from "@/components/BookingWidget";

const amenities = [
  { icon: Waves, title: "Infinity Pool", text: "An edgeless pool that melts into the horizon, open from dawn till starlight." },
  { icon: Utensils, title: "Beachside Dining", text: "Coastal tasting menus from a James Beard–nominated chef, served toes-in-sand." },
  { icon: Sparkles, title: "Ocean Spa", text: "Signature seaside rituals using marine botanicals and warm volcanic stones." },
  { icon: Sun, title: "Private Beach", text: "300 meters of powder-soft shoreline reserved exclusively for our guests." },
  { icon: Wind, title: "Sail & Snorkel", text: "Sunrise sails, guided reef snorkeling, and paddleboards at your doorstep." },
  { icon: ShieldCheck, title: "Concierge 24/7", text: "An attentive team curating every detail of your stay — quietly, beautifully." },
];

const testimonials = [
  { name: "Amelia & James", origin: "London, UK", text: "The most thoughtfully designed stay we've ever had. Every detail whispered luxury — and the sunsets stopped time." },
  { name: "Hiroshi Tanaka", origin: "Tokyo, JP", text: "From the welcome ritual to the overwater bungalow, Beach Hut redefined what a coastal escape can feel like." },
  { name: "Sofia Reyes", origin: "Madrid, ES", text: "A sanctuary. The beach, the food, the silence between waves — it is the rare place that truly delivers on its promise." },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Aerial view of Beach Hut resort at sunset" className="h-full w-full object-cover kenburns" />
          <div className="absolute inset-0 bg-gradient-to-b from-deep/40 via-deep/15 to-deep/85" />
        </div>
        <div className="container-luxe relative z-10 pb-16 pt-40 text-primary-foreground">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold reveal">Seacrest Bay · Est. 2008</p>
            <h1 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] reveal reveal-delay-1">
              Where the ocean<br />becomes <em className="text-gold not-italic">home.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed reveal reveal-delay-2">
              A luxury beachfront resort of suites, villas, and overwater bungalows — designed around stillness, salt air, and an unhurried sense of arrival.
            </p>
            <div className="mt-9 flex flex-wrap gap-4 reveal reveal-delay-3">
              <Link to="/rooms" className="btn-gold">Reserve Your Stay <ArrowRight size={16} /></Link>
              <Link to="/gallery" className="btn-ghost text-primary-foreground">Explore the Resort</Link>
            </div>
          </div>
          <div className="mt-14 reveal reveal-delay-4">
            <BookingWidget variant="hero" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-luxe grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow">A coastal sanctuary</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-foreground">An address shaped by sea, light, and intention.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">Set against a curve of white sand and shallow turquoise water, Beach Hut is a discreet enclave of just 38 keys. Architecture dissolves into the landscape; service is gentle and precise; and every room opens to the sound of the ocean.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">Whether you come for a long honeymoon, a quiet writing retreat, or a family gathering, our promise is simple — to give you back the rhythm of the sea.</p>
            <Link to="/about" className="btn-primary mt-8">Our Story <ArrowRight size={16} /></Link>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="image-hover rounded-2xl overflow-hidden shadow-soft aspect-[3/4]">
                <img src={galleryBeach} alt="Pristine beach at the resort" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="image-hover rounded-2xl overflow-hidden shadow-soft aspect-[3/4] mt-12">
                <img src={galleryPool} alt="Infinity pool overlooking the ocean" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-sand">
        <div className="container-luxe">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Amenities</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground">Curated for slow days and quiet luxuries.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((a) => (
              <div key={a.title} className="rounded-2xl bg-card border border-border p-8 hover:-translate-y-1 hover:shadow-luxe transition-all">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-sand text-ocean"><a.icon size={20} /></div>
                <h3 className="mt-5 font-display text-2xl text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-luxe">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow">Guest Reflections</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground">A stay remembered.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-card p-8 shadow-soft border border-border flex flex-col">
                <div className="flex gap-1 text-gold mb-4">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <blockquote className="font-display text-xl text-foreground leading-snug">"{t.text}"</blockquote>
                <figcaption className="mt-6 text-sm">
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-muted-foreground">{t.origin}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-luxe">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="eyebrow">Moments at Beach Hut</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground">A glimpse of the shoreline.</h2>
            </div>
            <Link to="/gallery" className="btn-ghost text-foreground self-start md:self-auto">Open the gallery <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[galleryBeach, gallerySpa, galleryDining, galleryPool].map((src, i) => (
              <div key={i} className={`image-hover rounded-2xl overflow-hidden ${i % 2 ? "aspect-[3/4] mt-8" : "aspect-square"}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-luxe">
          <div className="rounded-3xl bg-deep text-primary-foreground p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center overflow-hidden relative">
            <div>
              <p className="eyebrow text-gold">Plan your stay</p>
              <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight">Speak with our concierge.</h2>
              <p className="mt-5 text-primary-foreground/80 max-w-md">From a single suite to a private beach takeover, we tailor every detail. Tell us how you imagine your stay.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-gold">Contact Us</Link>
                <Link to="/rooms" className="btn-ghost text-primary-foreground">Browse Suites</Link>
              </div>
            </div>
            <div className="space-y-4 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-3"><MapPin size={18} className="text-gold" /> 12 Coastline Drive, Seacrest Bay</div>
              <div className="flex items-center gap-3"><Sparkles size={18} className="text-gold" /> Open year-round · 38 keys</div>
              <div className="flex items-center gap-3"><Star size={18} className="text-gold" fill="currentColor" /> Forbes Travel Guide · 5 Stars</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
