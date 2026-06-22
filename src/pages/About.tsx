import { Link } from "react-router-dom";
import { Award, Leaf, HandHeart, Users } from "lucide-react";
import galleryLobby from "@/assets/gallery-lobby.jpg";
import galleryBeach from "@/assets/gallery-beach.jpg";
import gallerySpa from "@/assets/gallery-spa.jpg";

const values = [
  { icon: HandHeart, title: "Genuine Hospitality", text: "We remember names, preferences, and the small things that turn a stay into a memory." },
  { icon: Leaf, title: "Coastal Stewardship", text: "Solar-powered operations, reef-safe products, and a working partnership with marine biologists." },
  { icon: Award, title: "Quiet Excellence", text: "Forbes Five-Star service without theatrics — the kind of luxury you feel rather than see." },
  { icon: Users, title: "A Family Affair", text: "Independently owned since 2008, with a team that has grown alongside our guests." },
];

const facilities = [
  "38 ocean-view suites & villas", "Two restaurants & a beach bar", "Cellar of 240+ wines",
  "Forbes 5-Star Ocean Spa", "50m infinity pool", "Private 300m beach",
  "Yoga & wellness pavilion", "Watersports & dive center", "Library & cinema lounge",
];

export default function About() {
  return (
    <>
      <section className="pt-36 pb-12 bg-sand">
        <div className="container-luxe text-center max-w-3xl">
          <p className="eyebrow">Our Story</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-foreground leading-tight">A family by the sea — for almost two decades.</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-luxe grid lg:grid-cols-2 gap-14 items-center">
          <div className="image-hover rounded-3xl overflow-hidden shadow-luxe aspect-[4/5]">
            <img src={galleryLobby} alt="Beach Hut lobby" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="eyebrow">Est. 2008</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground leading-tight">Born from a single sunset.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">Beach Hut began as a quiet promise made on a stretch of sand at golden hour — to build a place that honored the ocean rather than competed with it. Three generations of the founding family still walk these halls, refining every detail with the same care.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">Today our resort is recognized among the world's finest beachfront retreats, yet our spirit remains unchanged — small in scale, generous in feeling, and devoted to the rhythm of the coast.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-sand">
        <div className="container-luxe">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow">What we stand for</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground">Four quiet commitments.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-card border border-border p-8 hover:-translate-y-1 hover:shadow-soft transition-all">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-sand text-ocean"><v.icon size={20} /></div>
                <h3 className="mt-5 font-display text-xl text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-luxe grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow">Facilities</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground leading-tight">Everything you need. Nothing you don't.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">A considered set of spaces, designed to feel intimate even when the resort is full.</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-foreground/85">
              {facilities.map((f) => (
                <li key={f} className="flex items-start gap-2"><span className="text-gold mt-1">◆</span>{f}</li>
              ))}
            </ul>
            <Link to="/rooms" className="btn-primary mt-9">Reserve Your Stay</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="image-hover rounded-2xl overflow-hidden shadow-soft aspect-[3/4]">
              <img src={galleryBeach} alt="Private beach" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="image-hover rounded-2xl overflow-hidden shadow-soft aspect-[3/4] mt-12">
              <img src={gallerySpa} alt="Ocean spa" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
