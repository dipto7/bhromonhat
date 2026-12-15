import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const cols = [
  { t: "Explore", l: [["All packages", "/packages"], ["Destinations", "/destinations"], ["Agencies", "/agencies"], ["Compare packages", "/compare"]] },
  { t: "Company", l: [["About us", "/about"], ["Contact", "/contact"], ["For agencies", "/join"], ["Design system", "/about"]] },
  { t: "Help", l: [["Booking FAQ", "/faq"], ["Privacy policy", "/about"], ["Terms of use", "/about"], ["Report an agency", "/report"]] },
];

const social = [
  ["Facebook", "/icons/facebook.svg"],
  ["Instagram", "/icons/instagram.svg"],
  ["YouTube", "/icons/youtube.svg"],
  ["WhatsApp", "/icons/whatsapp.svg"],
];

export default function Footer() {
  return (
    <footer className="bg-[#111a2e] pb-7 pt-16 text-[#c9d1de]">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" aria-label="bhromonhat home" className="text-[22px] font-bold leading-[35.2px] tracking-[-0.66px] text-white">
              bhromonhat<span className="font-black text-[#6e9bff]">.</span>
            </Link>
            <p className="max-w-[320px] pt-[14px] text-[14px] leading-[22.4px]">
              A marketplace for tour packages across Bangladesh. Compare agencies, then book with the one you trust.
            </p>
            <div className="flex gap-[10px] pt-5">
              {social.map(([n, src]) => (
                <a key={n} href="#" aria-label={n} className="grid size-10 place-items-center rounded-full border border-white/20 hover:bg-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + src} alt="" width={16} height={16} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.t}>
              <h5 className="text-[14px] font-semibold leading-[22.4px] text-white">{c.t}</h5>
              <ul className="flex flex-col gap-[10px] pt-[14px] text-[14px] leading-[22.4px]">
                {c.l.map(([a, h]) => (
                  <li key={a}>
                    <Link href={h} className="hover:text-white">{a}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h5 className="text-[14px] font-semibold leading-[22.4px] text-white">Get in touch</h5>
            <ul className="flex flex-col gap-[10px] pt-[14px] text-[14px] leading-[22.4px]">
              <li className="flex items-center gap-2"><Phone size={16} strokeWidth={1.5} /> 09678-112233</li>
              <li className="flex items-center gap-2"><Mail size={16} strokeWidth={1.5} /> hello@bhromonhat.com</li>
              <li className="flex items-center gap-2"><MapPin size={16} strokeWidth={1.5} /> Banani, Dhaka 1213</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/[.12] pt-[22px] text-[13px] leading-[20.8px] md:flex-row md:justify-between">
          <span>© 2026 bhromonhat. Made in Dhaka.</span>
          <span>bhromonhat does not process payments. All bookings are confirmed with agencies.</span>
        </div>
      </div>
    </footer>
  );
}
