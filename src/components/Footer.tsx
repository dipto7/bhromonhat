import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Camera, PlayCircle, MessageCircle } from "lucide-react";
import { Logo } from "./Header";

const cols = [
  { t: "Explore", l: [["All packages", "/packages"], ["Destinations", "/destinations"], ["Agencies", "/agencies"], ["Compare packages", "/compare"]] },
  { t: "Company", l: [["About us", "/about"], ["Contact", "/contact"], ["For agencies", "/join"], ["Design system", "/about"]] },
  { t: "Help", l: [["Booking FAQ", "/faq"], ["Privacy policy", "/about"], ["Terms of use", "/about"], ["Report an agency", "/report"]] },
];

export default function Footer() {
  return (
    <footer className="bg-n-900 text-white/80">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-[280px] text-[14px] leading-[22px] text-white/70">
            A marketplace for tour packages across Bangladesh. Compare agencies, then book with the one you trust.
          </p>
          <div className="mt-5 flex gap-2">
            {[Globe, Camera, PlayCircle, MessageCircle].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="grid size-9 place-items-center rounded-full border border-white/15 hover:bg-white/10">
                <I size={15} />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <h4 className="mb-4 text-[14px] font-semibold text-white">{c.t}</h4>
            <ul className="space-y-3 text-[14px]">
              {c.l.map(([a, h]) => (
                <li key={a}>
                  <Link href={h} className="hover:text-white">{a}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="mb-4 text-[14px] font-semibold text-white">Get in touch</h4>
          <ul className="space-y-3 text-[14px]">
            <li className="flex items-center gap-2"><Phone size={15} /> 09678-112233</li>
            <li className="flex items-center gap-2"><Mail size={15} /> hello@bhromonhat.com</li>
            <li className="flex items-center gap-2"><MapPin size={15} /> Banani, Dhaka 1213</li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-white/60 md:flex-row md:justify-between">
        <span>© 2026 bhromonhat. Made in Dhaka.</span>
        <span>bhromonhat does not process payments. All bookings are confirmed with agencies.</span>
      </div>
    </footer>
  );
}
