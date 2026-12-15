// Sample data taken from the Figma design (bhromonhat). All ratings/agencies are sample data.

export type Destination = {
  slug: string;
  name: string;
  img: string;
  blurb: string;
  best: string;
  travel: string;
  packages: number;
  agencies: number;
  from: number;
};

export type Agency = {
  slug: string;
  name: string;
  tagline: string;
  rating: number;
  reviews: number;
  packages: number;
  destinations: string[];
  img: string;
  logo: string;
  reply: string;
};

export type Pkg = {
  slug: string;
  title: string;
  agency: string; // agency slug
  dest: string; // destination slug
  nights: number;
  rating: number;
  reviews: number;
  price: number;
  transport: string;
  includes: string[];
  types: string[];
  img: string;
};

export const IMG = {
  coxs: "/img/hero.jpg",
  saint: "/img/d1.jpg",
  sylhet: "/img/d2.jpg",
  sundarbans: "/img/d3.jpg",
  bandarban: "/img/d4.jpg",
  kuakata: "/img/d5.jpg",
};

export const destinations: Destination[] = [
  { slug: "coxs-bazar", name: "Cox's Bazar", img: IMG.coxs, blurb: "The longest natural sea beach in the world — sunsets, Marine Drive and Himchari.", best: "Best Nov – Mar", travel: "10 hrs by bus · 1 hr by air", packages: 7, agencies: 4, from: 7900 },
  { slug: "saint-martin", name: "Saint Martin", img: IMG.saint, blurb: "Bangladesh’s only coral island. Clear water, coconut palms and Chera Dwip.", best: "Best Nov – Feb", travel: "Bus to Teknaf + ship", packages: 4, agencies: 2, from: 6900 },
  { slug: "sylhet", name: "Sylhet", img: IMG.sylhet, blurb: "Tea gardens, swamp forest and clear rivers on the Indian border.", best: "Best Jun – Oct (rivers), all year", travel: "6 hrs by train · 45 min by air", packages: 3, agencies: 2, from: 8600 },
  { slug: "sundarbans", name: "Sundarbans", img: IMG.sundarbans, blurb: "The largest mangrove forest on earth — on a boat, with forest guards.", best: "Best Oct – Mar", travel: "Bus or train to Khulna", packages: 3, agencies: 1, from: 7800 },
  { slug: "bandarban", name: "Bandarban", img: IMG.bandarban, blurb: "Hill tracts above the clouds: Nilgiri, Boga Lake and Nafakhum.", best: "Best Sep – Feb", travel: "8 hrs by bus", packages: 3, agencies: 3, from: 11500 },
  { slug: "kuakata", name: "Kuakata", img: IMG.kuakata, blurb: "The beach where you can watch both sunrise and sunset over the sea.", best: "Best Oct – Mar", travel: "Padma bridge, 6 hrs by bus", packages: 3, agencies: 2, from: 7600 },
];

export const agencies: Agency[] = [
  { slug: "mangrove-explorers", name: "Mangrove Explorers", tagline: "Licensed Sundarbans boat safaris", rating: 4.9, reviews: 176, packages: 3, destinations: ["Sundarbans"], img: IMG.sundarbans, logo: IMG.sylhet, reply: "Replies within 1 hour" },
  { slug: "nilachal-tours", name: "Nilachal Tours", tagline: "Sea, hills and island trips since 2014", rating: 4.8, reviews: 312, packages: 6, destinations: ["Cox's Bazar", "Saint Martin", "Sylhet", "Bandarban"], img: IMG.saint, logo: IMG.coxs, reply: "Replies within 1 hour" },
  { slug: "shapla-holidays", name: "Shapla Holidays", tagline: "Family-friendly tours across Sylhet", rating: 4.7, reviews: 204, packages: 4, destinations: ["Cox's Bazar", "Sylhet", "Bandarban"], img: IMG.sylhet, logo: IMG.sundarbans, reply: "Replies within 1 hour" },
  { slug: "hill-trail-adventures", name: "Hill Trail Adventures", tagline: "Treks in the Bandarban hills", rating: 4.7, reviews: 88, packages: 1, destinations: ["Bandarban"], img: IMG.bandarban, logo: IMG.kuakata, reply: "Replies within 3 hours" },
  { slug: "blue-wave-tours", name: "Blue Wave Tours", tagline: "Resort stays and couple getaways", rating: 4.6, reviews: 92, packages: 3, destinations: ["Cox's Bazar", "Kuakata"], img: IMG.kuakata, logo: IMG.saint, reply: "Replies within 2 hours" },
  { slug: "sea-pearl-travels", name: "Sea Pearl Travels", tagline: "Budget beach trips for student groups", rating: 4.5, reviews: 138, packages: 4, destinations: ["Cox's Bazar", "Saint Martin"], img: IMG.kuakata, logo: IMG.saint, reply: "Replies within 2 hours" },
  { slug: "sunset-kuakata-tours", name: "Sunset Kuakata Tours", tagline: "Sunrise & sunset trips to Kuakata", rating: 4.5, reviews: 61, packages: 2, destinations: ["Kuakata"], img: IMG.kuakata, logo: IMG.bandarban, reply: "Replies within 2 hours" },
];

export const packages: Pkg[] = [
  { slug: "coxs-bazar-standard", title: "Cox’s Bazar Standard Package", agency: "nilachal-tours", dest: "coxs-bazar", nights: 3, rating: 4.7, reviews: 128, price: 12500, transport: "AC bus from Dhaka", includes: ["Hotel", "Breakfast", "Transport"], types: ["Family", "Couple", "Friends"], img: IMG.coxs },
  { slug: "sylhet-tea-ratargul", title: "Sylhet Tea Garden & Ratargul Tour", agency: "shapla-holidays", dest: "sylhet", nights: 2, rating: 4.8, reviews: 156, price: 8900, transport: "Intercity train", includes: ["Hotel", "Transport", "Tour guide"], types: ["Family", "Friends"], img: IMG.sylhet },
  { slug: "sundarbans-boat-safari", title: "Sundarbans Boat Safari", agency: "mangrove-explorers", dest: "sundarbans", nights: 2, rating: 4.9, reviews: 60, price: 14200, transport: "Train to Khulna", includes: ["Boat stay", "All meals", "Tour guide"], types: ["Family", "Adventure"], img: IMG.sundarbans },
  { slug: "coxs-bazar-family", title: "Family Package with Himchari & Marine Drive", agency: "shapla-holidays", dest: "coxs-bazar", nights: 3, rating: 4.8, reviews: 97, price: 18900, transport: "Flight from Dhaka", includes: ["Hotel", "All meals", "Airport pickup"], types: ["Family"], img: IMG.coxs },
  { slug: "saint-martin-2-night", title: "Saint Martin 2-Night Island Stay", agency: "nilachal-tours", dest: "saint-martin", nights: 2, rating: 4.8, reviews: 86, price: 10900, transport: "AC bus + ship", includes: ["Hotel", "Ship ticket", "All meals"], types: ["Family", "Couple"], img: IMG.saint },
  { slug: "sreemangal-ratargul-jaflong", title: "Sreemangal, Ratargul & Jaflong", agency: "shapla-holidays", dest: "sylhet", nights: 3, rating: 4.7, reviews: 88, price: 11200, transport: "Private car", includes: ["Resort", "Breakfast", "Transport", "Tour guide"], types: ["Family", "Couple"], img: IMG.sylhet },
  { slug: "saint-martin-escape", title: "Saint Martin Island Escape", agency: "sea-pearl-travels", dest: "saint-martin", nights: 2, rating: 4.6, reviews: 94, price: 9800, transport: "AC bus + ship", includes: ["Resort", "Ship ticket", "All meals"], types: ["Friends", "Students"], img: IMG.saint },
  { slug: "coxs-bazar-inani", title: "Cox’s Bazar & Inani Beach Getaway", agency: "sea-pearl-travels", dest: "coxs-bazar", nights: 2, rating: 4.5, reviews: 64, price: 8400, transport: "Non-AC bus", includes: ["Hotel", "Breakfast", "Sightseeing"], types: ["Friends", "Students"], img: IMG.coxs },
  { slug: "sea-view-couple-retreat", title: "Sea-view Couple Retreat", agency: "blue-wave-tours", dest: "coxs-bazar", nights: 2, rating: 4.6, reviews: 52, price: 15600, transport: "AC bus from Dhaka", includes: ["Resort", "Breakfast", "Transport"], types: ["Couple"], img: IMG.coxs },
  { slug: "coxs-bazar-couple-weekend", title: "Cox’s Bazar Couple Weekend", agency: "nilachal-tours", dest: "coxs-bazar", nights: 2, rating: 4.5, reviews: 57, price: 9400, transport: "AC bus from Dhaka", includes: ["Hotel", "All meals", "Transport"], types: ["Couple", "Family"], img: IMG.coxs },
  { slug: "saint-martin-chera-dwip", title: "Saint Martin & Chera Dwip Tour", agency: "nilachal-tours", dest: "saint-martin", nights: 3, rating: 4.7, reviews: 39, price: 14500, transport: "AC bus + ship", includes: ["Hotel", "Ship ticket", "All meals"], types: ["Friends", "Adventure"], img: IMG.saint },
  { slug: "sylhet-tea-garden-trip", title: "Sylhet Tea Garden Trip", agency: "nilachal-tours", dest: "sylhet", nights: 2, rating: 4.6, reviews: 33, price: 8600, transport: "Intercity train", includes: ["Hotel", "All meals", "Transport"], types: ["Friends", "Students"], img: IMG.sylhet },
  { slug: "bandarban-nilgiri-boga", title: "Bandarban Nilgiri & Boga Lake", agency: "nilachal-tours", dest: "bandarban", nights: 3, rating: 4.6, reviews: 41, price: 13800, transport: "AC bus from Dhaka", includes: ["Hotel", "All meals", "Transport"], types: ["Friends", "Adventure", "Family"], img: IMG.bandarban },
  { slug: "bandarban-hill-trek", title: "Bandarban Hill Trek & Nafakhum", agency: "hill-trail-adventures", dest: "bandarban", nights: 3, rating: 4.7, reviews: 44, price: 11500, transport: "Non-AC bus", includes: ["Camp stay", "All meals", "Tour guide"], types: ["Adventure", "Students"], img: IMG.bandarban },
  { slug: "kuakata-sunrise-sunset", title: "Kuakata Sunrise & Sunset", agency: "sunset-kuakata-tours", dest: "kuakata", nights: 2, rating: 4.5, reviews: 38, price: 7600, transport: "AC bus via Padma bridge", includes: ["Hotel", "Breakfast", "Transport"], types: ["Family", "Couple"], img: IMG.kuakata },
];

export const tk = (n: number) => "৳" + n.toLocaleString("en-IN");
export const dur = (n: number) => `${n}N · ${n + 1}D`;
export const agencyOf = (slug: string) => agencies.find((a) => a.slug === slug)!;
export const destOf = (slug: string) => destinations.find((d) => d.slug === slug)!;
export const pkgOf = (slug: string) => packages.find((p) => p.slug === slug);

export const faqs = [
  { q: "Do I pay on bhromonhat?", a: "No. bhromonhat doesn’t take payments. You send a free booking request, the agency calls to confirm the final price and payment method with you directly — bKash, bank transfer or cash at their office." },
  { q: "Is sending a booking request free?", a: "Yes, always. A request is not a booking — nothing is confirmed until you and the agency agree on the call." },
  { q: "How are agencies verified?", a: "We check each agency’s trade licence and, where they have it, TOAB membership. Verified agencies show a blue tick." },
  { q: "Can I ask an agency to customise a package?", a: "Yes. Add a note to your request — a different hotel, extra night or private car — and the agency will quote it on the call." },
  { q: "What happens if the agency doesn’t reply?", a: "Agencies are asked to call within 24 hours. If they don’t, cancel the request from “My requests” and send it to another agency, or report it and we’ll follow up." },
];

export const packageFaqs = [
  { q: "Is the price fixed?", a: "The price shown is the starting price for 2 people sharing a room. The agency confirms the final price on the call, based on your date and group size." },
  { q: "Can we go on a different date?", a: "Yes. Pick any date in the request form — the agency will tell you if it’s available." },
  { q: "Is the hotel the same every time?", a: "Usually. In peak season the agency may use a same-standard hotel nearby and will tell you before you pay." },
  { q: "Do you arrange food for children?", a: "Most agencies can. Mention ages in your request note and they’ll plan for it." },
];
