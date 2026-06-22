import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-deep text-primary-foreground mt-32">
      <div className="container-luxe py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-deep font-display text-lg">B</span>
            <span className="font-display text-2xl">Beach Hut</span>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-xs">
            A luxury beachfront sanctuary where the ocean meets refined hospitality. Designed for those who seek stillness, beauty, and the sea.
          </p>
        </div>

        <div>
          <h4 className="eyebrow text-gold mb-5">Explore</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link to="/rooms" className="hover:text-gold transition-colors">Accommodations</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-gold mb-5">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> 12 Coastline Drive, Seacrest Bay</li>
            <li className="flex items-start gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /> +1 (555) 240-7788</li>
            <li className="flex items-start gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /> reservations@beachhut.com</li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-gold mb-5">Newsletter</h4>
          <p className="text-sm text-primary-foreground/70 mb-4">Whispers from the shore — quiet updates, seasonal offers.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input type="email" placeholder="Your email" className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm placeholder:text-primary-foreground/50 focus:outline-none focus:border-gold" />
            <button className="rounded-full bg-gold text-deep px-4 py-2.5 text-sm font-semibold hover:bg-gold/90 transition-colors">Join</button>
          </form>
          <div className="flex gap-3 mt-6">
            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:bg-gold hover:text-deep hover:border-gold transition-colors"><Instagram size={16} /></a>
            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:bg-gold hover:text-deep hover:border-gold transition-colors"><Facebook size={16} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-luxe py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Beach Hut Resort. All rights reserved.</p>
          <p>Crafted with care, by the sea.</p>
        </div>
      </div>
    </footer>
  );
}
