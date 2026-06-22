import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", checkin: "", checkout: "", guests: "2", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Inquiry sent", { description: "Our concierge will reply within the hour." });
    setForm({ name: "", email: "", phone: "", checkin: "", checkout: "", guests: "2", message: "" });
  };

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <section className="pt-36 pb-12 bg-sand">
        <div className="container-luxe text-center max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-foreground leading-tight">We'd love to host you.</h1>
          <p className="mt-6 text-muted-foreground">Tell us how you imagine your stay, and our concierge will design it around you.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-luxe grid lg:grid-cols-[1.4fr_1fr] gap-10">
          <form onSubmit={onSubmit} className="rounded-3xl bg-card border border-border p-8 md:p-10 shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-6">Booking Inquiry</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <Input label="Full Name" required value={form.name} onChange={update("name")} />
              <Input label="Email" type="email" required value={form.email} onChange={update("email")} />
              <Input label="Phone" value={form.phone} onChange={update("phone")} />
              <SelectField label="Guests" value={form.guests} onChange={update("guests")}>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Guests</option>)}
              </SelectField>
              <Input label="Check in" type="date" value={form.checkin} onChange={update("checkin")} />
              <Input label="Check out" type="date" value={form.checkout} onChange={update("checkout")} />
            </div>
            <div className="mt-5">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-medium">Message</span>
                <textarea rows={5} value={form.message} onChange={update("message")} placeholder="Tell us about your trip — anniversary, family stay, dietary notes…" className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-ocean transition-colors" />
              </label>
            </div>
            <button type="submit" className="btn-primary mt-7">Send Inquiry <Send size={16} /></button>
          </form>

          <div className="space-y-5">
            <InfoCard icon={<Phone size={18} />} label="Call us" value="+1 (555) 240-7788" href="tel:+15552407788" sub="Daily, 7am – 11pm" />
            <InfoCard icon={<Mail size={18} />} label="Email" value="reservations@beachhut.com" href="mailto:reservations@beachhut.com" sub="Reply within 1 hour" />
            <InfoCard icon={<MapPin size={18} />} label="Visit" value="12 Coastline Drive, Seacrest Bay" sub="Open year-round" />
            <a href="https://wa.me/15552407788" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-deep text-primary-foreground p-5 hover:bg-deep/90 transition-colors group">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gold text-deep shrink-0"><MessageCircle size={20} /></div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">WhatsApp</p>
                <p className="font-display text-xl mt-0.5">Chat with concierge</p>
                <p className="text-xs text-primary-foreground/70 mt-0.5">Replies in minutes</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-luxe">
          <div className="rounded-3xl overflow-hidden shadow-luxe border border-border aspect-[16/9] md:aspect-[21/9]">
            <iframe title="Beach Hut location" src="https://www.google.com/maps?q=Maldives+resort&output=embed" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}

function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-medium">{label}</span>
      <input {...props} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-ocean transition-colors" />
    </label>
  );
}

function SelectField({ label, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-medium">{label}</span>
      <select {...props} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-ocean transition-colors">
        {children}
      </select>
    </label>
  );
}

function InfoCard({ icon, label, value, sub, href }: { icon: React.ReactNode; label: string; value: string; sub?: string; href?: string }) {
  const Tag: any = href ? "a" : "div";
  return (
    <Tag href={href} className="flex items-center gap-4 rounded-2xl bg-card border border-border p-5 hover:border-gold/60 hover:-translate-y-0.5 transition-all shadow-soft">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-sand text-ocean shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
        <p className="font-display text-lg text-foreground mt-0.5 truncate">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </Tag>
  );
}
