import { useState } from "react";
import { CalendarDays, Users, BedDouble, Search } from "lucide-react";
import { toast } from "sonner";

interface Props { variant?: "hero" | "panel"; }

export function BookingWidget({ variant = "hero" }: Props) {
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Availability request received", {
      description: "Our concierge will reach out within the hour to confirm.",
    });
  };

  const wrap = variant === "hero"
    ? "bg-background/95 backdrop-blur-xl shadow-luxe"
    : "bg-card shadow-soft border border-border";

  return (
    <form onSubmit={onSubmit} className={`rounded-2xl ${wrap} p-4 md:p-3 grid gap-3 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-end`}>
      <Field icon={<CalendarDays size={16} />} label="Check in">
        <input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} className="w-full bg-transparent text-sm font-medium text-foreground focus:outline-none" />
      </Field>
      <Field icon={<CalendarDays size={16} />} label="Check out">
        <input type="date" value={checkOut} min={checkIn || today} onChange={(e) => setCheckOut(e.target.value)} className="w-full bg-transparent text-sm font-medium text-foreground focus:outline-none" />
      </Field>
      <Field icon={<Users size={16} />} label="Guests">
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full bg-transparent text-sm font-medium text-foreground focus:outline-none">
          {[1, 2, 3, 4, 5, 6].map((n) => (<option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>))}
        </select>
      </Field>
      <Field icon={<BedDouble size={16} />} label="Rooms">
        <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className="w-full bg-transparent text-sm font-medium text-foreground focus:outline-none">
          {[1, 2, 3, 4].map((n) => (<option key={n} value={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>))}
        </select>
      </Field>
      <button type="submit" className="btn-primary justify-center h-12 md:h-auto">
        <Search size={16} /> Check Availability
      </button>
    </form>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block rounded-xl px-4 py-2.5 hover:bg-muted/60 transition-colors cursor-pointer">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-medium">
        <span className="text-ocean">{icon}</span> {label}
      </div>
      <div className="mt-1">{children}</div>
    </label>
  );
}
