import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteLayout, PageHeader, meta } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => meta("Επικοινωνία & Ραντεβού — Δρ. Ελένη Παρασκευοπούλου", "Κλείστε χειρουργική συνεδρία. Τηλέφωνο, email και διεύθυνση κλινικής."),
  component: Contact,
});

const MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59668.74909527971!2d23.75061929345271!3d38.002610097910214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a19954baf09b31%3A0x9d511310fc7da0cc!2zzqfOtc65z4HOv8-Fz4HOs8-Mz4IgLSDOo8-Ez4HOsc-EzrnPic-EzrnOus-Mz4IgzpnOsc-Ez4HPjM-CIC0gzpXOm86Vzp3OlyDOoM6RzqHOkc6jzprOlc6lzp_OoM6fzqXOm86fzqU!5e1!3m2!1sel!2sgr!4v1796633903595!5m2!1sel!2sgr";

const clinicAddress = "Λεωφ.Κηφισίας 312Α\nΧαλάνδρι, 15232\n2ο Όροφος";

const socials = [
  { icon: Facebook, label: "Facebook", handle: "my-surgeon.gr", href: "https://www.facebook.com/my-surgeon.gr" },
  { icon: Instagram, label: "Instagram", handle: "@my_surgeon.gr", href: "https://www.instagram.com/my_surgeon.gr" },
];

function ContactCard({ icon: Icon, label, value, href }: { icon: LucideIcon; label: string; value: string; href: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-8 text-center shadow-soft">
      <Icon className="mx-auto h-7 w-7 text-secondary" />
      <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <a href={href}
        className="mt-1 block font-semibold text-olive-deep underline-offset-4 transition-opacity hover:opacity-70 hover:underline">
        {value}
      </a>
    </div>
  );
}

function Contact() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Επικοινωνία" title="Κλείστε ραντεβού" intro={"Καλέστε μας ή στείλτε email για να κλείσετε το ραντεβού σας.\u00a0\nΤα επείγοντα περιστατικά εξετάζονται το συντομότερο δυνατό."} />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-center font-display text-2xl text-olive-deep">Στοιχεία Επικοινωνίας</h2>
        <div className="mx-auto mt-6 grid max-w-2xl gap-6 sm:grid-cols-2">
          <ContactCard icon={Phone} label="Τηλέφωνο" value="6983528105" href="tel:+306983528105" />
          <ContactCard icon={Mail} label="Email" value="info@my-surgeon.gr" href="mailto:info@my-surgeon.gr" />
        </div>
        <div className="mt-6">
          <h2 className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Ακολουθήστε μας</h2>
          <div className="mx-auto mt-5 grid max-w-2xl gap-6 sm:grid-cols-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-lg border border-border bg-card p-6 shadow-soft transition-colors hover:border-secondary">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted">
                  <s.icon className="h-5 w-5 text-secondary" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{s.label}</span>
                  <span className="font-semibold text-olive-deep">{s.handle}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-border bg-card p-8 text-center shadow-soft">
          <MapPin className="mx-auto h-7 w-7 text-secondary" />
          <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">ΙΑΤΡΕΙΟ</p>
          <p className="mt-1 whitespace-pre-line font-semibold text-olive-deep">{clinicAddress}</p>
          <h2 className="mt-8 text-center font-display text-2xl text-olive-deep">Που θα μας βρείτε</h2>
          <div className="mt-4 overflow-hidden rounded-md border border-border">
            <iframe
              title="Χάρτης — ΙΑΤΡΕΙΟ, Λεωφ. Κηφισίας 312Α, Χαλάνδρι"
              src={MAP_URL}
              className="h-[380px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
