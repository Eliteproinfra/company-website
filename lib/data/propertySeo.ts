/**
 * Hand-written search metadata for a listing. Every field is optional: the page
 * falls back to the listing's own title and description for whatever is missing.
 */
export type PropertySeo = {
  /** Used verbatim for both <title> and og:title (no site-name suffix). */
  title?: string;
  description?: string;
  keywords?: string;
  /** Falls back to the meta description. */
  ogDescription?: string;
  /** Falls back to the listing title. */
  ogImageAlt?: string;
};

/**
 * What a listing's metadata should be, given what the admin has stored for it.
 *
 * NULL means the listing has not been saved since the SEO section was added, so
 * the entry below still applies. Once saved, the stored object wins even when
 * every field is blank — otherwise clearing the fields would bring the old text
 * back. Returns undefined when there is nothing hand-written to use.
 */
export function resolvePropertySeo(
  slug: string,
  stored: PropertySeo | null | undefined
): PropertySeo | undefined {
  if (!stored) return propertySeo[slug];
  const filled = Object.entries(stored).filter(([, value]) => value);
  return filled.length ? (Object.fromEntries(filled) as PropertySeo) : undefined;
}

/**
 * Starting values for listings whose SEO predates the admin's "SEO / Meta tags"
 * section. New metadata belongs in the admin, not here.
 *
 * Keyed by the exact stored slug, capitalisation included. Changing a listing's
 * slug in the admin means renaming its key here, or it silently reverts to the
 * metadata generated from the listing itself.
 */
export const propertySeo: Record<string, PropertySeo> = {
  "DLF-The-Dahlias-DLF-Phase-5-Gurugram": {
    title: "DLF The Dahlias Gurgaon | Luxury 4 & 5 BHK Homes",
    description:
      "Explore DLF The Dahlias in Sector 54, Gurgaon. Discover ultra-luxury 4 & 5 BHK residences and penthouses in DLF Phase 5. Enquire for price and availability!",
    keywords:
      "DLF The Dahlias Gurgaon, DLF The Dahlias Sector 54, DLF The Dahlias DLF Phase 5, DLF The Dahlias Golf Course Road, DLF The Dahlias price, DLF The Dahlias apartments, DLF The Dahlias 4 BHK, DLF The Dahlias 5 BHK, DLF The Dahlias penthouse, Luxury apartments in Gurgaon, Ultra luxury apartments in Gurgaon, Luxury apartments in Sector 54 Gurgaon, Premium apartments in DLF Phase 5, Luxury homes on Golf Course Road Gurgaon",
    ogDescription:
      "Discover DLF The Dahlias, an ultra-luxury residential development in Sector 54, DLF Phase 5, Gurugram. Explore premium residences and enquire for exclusive property details.",
    ogImageAlt: "DLF The Dahlias luxury residences in Sector 54 Gurgaon",
  },
  "ELIE-SAAB-Residences-Sector-98-Noida": {
    title: "ELIE SAAB Residences Noida | Luxury 3 & 4 BHK Homes",
    description:
      "Explore ELIE SAAB Residences in Sector 98, Noida. Discover luxury 3 & 4 BHK branded residences by Smartworld. Enquire for project details, floor plans and availability.",
    ogDescription:
      "Discover ELIE SAAB Residences in Sector 98, Noida — a luxury branded residential collaboration by Smartworld and ELIE SAAB. Explore 3 & 4 bedroom residences.",
    ogImageAlt: "ELIE SAAB Residences luxury apartments in Sector 98, Noida",
  },
  "Experion-Sector-88A-Dwarka-Expressway-Gurugram": {
    title: "Experion Sector 88A Gurgaon | Luxury 3 & 4 BHK Apartments",
    description:
      "Discover Experion Sector 88A, Gurugram, near Dwarka Expressway. Explore premium 3 & 4 BHK residences at Experion Emerelle Reserve. Enquire for price and availability!",
    keywords:
      "Experion Sector 88A Gurgaon, Experion 88A Gurgaon, Experion Emerelle Reserve Gurgaon, Experion Emerelle Reserve Sector 88A, Experion Sector 88A price, Experion Dwarka Expressway, Experion Gurgaon apartments, Experion 3 BHK apartments Gurgaon, Experion 4 BHK apartments Gurgaon, Experion luxury apartments, Luxury apartments in Sector 88A Gurgaon, Flats in Sector 88A Gurgaon, Luxury apartments on Dwarka Expressway, Premium residential projects in Gurgaon, New launch projects in Gurgaon, Upcoming residential projects in Gurgaon, Luxury flats in New Gurgaon",
    ogDescription:
      "Explore premium 3 & 4 BHK residences at Experion Emerelle Reserve, Sector 88A, Gurugram, near Dwarka Expressway. Discover modern architecture, premium amenities and an exclusive lifestyle. Enquire today!",
  },
  "DLF-The-Aureva-Sector-63-Gurgaon": {
    title: "DLF The Aureva Gurgaon | Luxury Senior Living Residences",
    description:
      "Discover DLF The Aureva in Sector 63, Gurgaon. Explore luxury 4 BHK senior living residences on Golf Course Extension Road. Enquire for price and availability!",
    keywords:
      "DLF The Aureva Gurgaon, DLF The Aureva Sector 63, DLF Aureva Gurgaon, DLF The Aureva price, DLF Aureva 4 BHK, DLF Aureva Golf Course Extension Road, DLF senior living Gurgaon, Luxury senior living in Gurgaon, Senior living apartments in Gurgaon, Senior citizen homes in Gurgaon, Luxury retirement homes in Gurgaon, Premium senior living residences Gurgaon, 4 BHK luxury apartments in Sector 63 Gurgaon, Luxury apartments in Sector 63 Gurgaon, DLF luxury residences Gurgaon, Retirement housing projects in Gurgaon",
    ogDescription:
      "Explore DLF The Aureva, Sector 63, Gurgaon. Discover premium 4 BHK senior living residences with wellness facilities, healthcare support and luxury amenities on Golf Course Extension Road. Enquire today!",
  },
  "dlf-the-magnolias-Golf-Course-Road-DLF-Phase-5-Gurugram": {
    title: "DLF The Magnolias Gurgaon | Ultra Luxury Apartments",
    description:
      "Discover DLF The Magnolias in Sector 42, Gurgaon. Explore ultra-luxury 4 & 5 BHK residences on Golf Course Road, DLF Phase 5. Enquire for price and availability!",
    keywords:
      "DLF The Magnolias Gurgaon, DLF The Magnolias Sector 42, DLF Magnolias Golf Course Road, DLF The Magnolias DLF Phase 5, DLF The Magnolias price, DLF Magnolias apartments Gurgaon, DLF Magnolias 4 BHK, DLF Magnolias 5 BHK, DLF Magnolias penthouses, Ultra luxury apartments in Gurgaon, Luxury apartments in Sector 42 Gurgaon, Luxury apartments in DLF Phase 5, Premium apartments on Golf Course Road, Golf Course Road luxury apartments, Ready to move luxury apartments in Gurgaon, Luxury penthouses in Gurgaon",
    ogDescription:
      "Explore ultra-luxury residences at DLF The Magnolias, Sector 42, DLF Phase 5, Golf Course Road, Gurugram. Discover premium homes, exclusive amenities and an exceptional lifestyle. Enquire for property details!",
  },
  "L-T-Realty-Aravista-Sector-86-Gurugram": {
    title: "L&T Realty Aravista Gurgaon | Luxury 3 & 4 BHK Apartments",
    description:
      "Discover L&T Realty Aravista in Sector 86, Gurgaon. Explore premium 3 & 4 BHK residences across a 20-acre development in New Gurgaon. Enquire for price and availability!",
    keywords:
      "L&T Realty Aravista Gurgaon, L&T Aravista Sector 86 Gurgaon, L&T Realty Aravista Sector 86, L&T Aravista Gurgaon price, L&T Realty Aravista price, L&T Aravista 3 BHK, L&T Aravista 4 BHK, L&T Realty apartments Gurgaon, L&T Realty new project Gurgaon, L&T Aravista floor plan, L&T Aravista amenities, Luxury apartments in Sector 86 Gurgaon, 3 BHK apartments in Sector 86 Gurgaon, 4 BHK apartments in Gurgaon, Luxury apartments in New Gurgaon, New launch projects in Gurgaon, Premium residential projects in Gurgaon, Luxury flats in New Gurgaon, Residential projects near Dwarka Expressway Gurgaon",
    ogDescription:
      "Explore L&T Realty Aravista, Sector 86, Gurugram. Discover premium 3 & 4 BHK residences, expansive green spaces, modern amenities and thoughtfully designed homes. Enquire for exclusive property details!",
  },
  "Cocoa-County-Sector-88A-Gurgaon": {
    title: "Cocoa County Gurgaon | Luxury 3 & 4 BHK Apartments",
    description:
      "Discover Cocoa County in Sector 88A, Gurgaon. Explore premium 3 & 4 BHK luxury residences on Dwarka Expressway. Enquire for price, floor plans and availability!",
    keywords:
      "Cocoa County Gurgaon, Cocoa County Sector 88A, Cocoa County Dwarka Expressway, Cocoa County Gurgaon price, Cocoa County apartments, Cocoa County 3 BHK, Cocoa County 4 BHK, Cocoa County floor plan, Cocoa County amenities, County Group Gurgaon, County Group Sector 88A, Luxury apartments in Sector 88A Gurgaon, 3 BHK flats in Sector 88A Gurgaon, 4 BHK apartments in Gurgaon, Luxury apartments on Dwarka Expressway, Premium residential projects in Gurgaon, New launch projects in Gurgaon, Luxury flats in New Gurgaon, Residential projects near Dwarka Expressway, Ultra luxury apartments in Gurgaon",
    ogDescription:
      "Explore Cocoa County in Sector 88A, Gurugram. Discover premium 3 & 4 BHK residences, modern architecture, landscaped green spaces and luxury lifestyle amenities near Dwarka Expressway. Enquire for exclusive property details!",
  },
  "westin-residences": {
    title: "Westin Residences Gurgaon | Luxury 3 & 4 BHK Apartments",
    description:
      "Discover Westin Residences in Sector 103, Gurgaon. Explore luxury 3 & 4 BHK branded residences by Whiteland Corporation on Dwarka Expressway. Enquire for price and availability!",
    keywords:
      "Westin Residences Gurgaon, Westin Residences Gurugram, Westin Residences Sector 103, Westin Residences Dwarka Expressway, Whiteland Westin Residences, Westin Residences Gurgaon price, Westin Residences 3 BHK, Westin Residences 4 BHK, Westin branded residences Gurgaon, Whiteland Urban Resort Gurgaon, Urban Resort Sector 103, Marriott branded residences Gurgaon, Luxury branded residences in Gurgaon, Luxury apartments in Sector 103 Gurgaon, 3 BHK apartments in Sector 103 Gurgaon, 4 BHK apartments in Gurgaon, Luxury apartments on Dwarka Expressway, Premium residential projects in Gurgaon, Ultra luxury apartments in Gurgaon",
    ogDescription:
      "Explore Westin Residences in Sector 103, Gurugram. Discover premium 3 & 4 BHK branded residences by Whiteland Corporation, featuring hotel-inspired hospitality, wellness facilities and world-class amenities. Enquire for exclusive property details!",
  },
  "DLF-The-Camellias": {
    title: "DLF The Camellias Gurgaon | Luxury 4 & 5 BHK Homes",
    description:
      "Discover DLF The Camellias in Sector 42, Gurgaon. Explore ultra-luxury 4 & 5 BHK apartments and exclusive penthouses on Golf Course Road.",
    keywords:
      "DLF The Camellias Gurgaon, DLF The Camellias Sector 42, DLF The Camellias DLF Phase 5, DLF The Camellias Golf Course Road, DLF The Camellias price, DLF The Camellias 4 BHK, DLF The Camellias 5 BHK, DLF The Camellias penthouse, luxury apartments in Gurgaon, ultra luxury apartments in Gurugram, ready to move luxury apartments Gurgaon, premium residences Golf Course Road",
    ogDescription:
      "Explore ultra-luxury 4 & 5 BHK apartments and exclusive penthouses at DLF The Camellias, Sector 42, DLF Phase 5, Golf Course Road, Gurgaon. Enquire for property details and availability.",
    ogImageAlt: "DLF The Camellias ultra-luxury residences in Sector 42, Gurgaon",
  },
  "Franck-Muller-Residences-Sector-43": {
    title: "Franck Muller Residences Gurgaon | Luxury 4 & 5 BHK Homes",
    description:
      "Explore Franck Muller Residences in Sector 43, Gurgaon. Discover ultra-luxury 4 & 5 BHK branded residences by M3M in collaboration with Franck Muller.",
    keywords:
      "Franck Muller Residences Gurgaon, Franck Muller Residences Sector 43, M3M Franck Muller Residences, Franck Muller Residences Golf Course Road, Franck Muller Residences price, Franck Muller 4 BHK apartments, Franck Muller 5 BHK apartments, M3M luxury residences Gurgaon, branded residences in Gurgaon, ultra luxury apartments in Gurugram, luxury apartments Sector 43 Gurgaon",
    ogDescription:
      "Discover Franck Muller Residences in Sector 43, Golf Course Road, Gurugram. Explore ultra-luxury branded 4 & 5 BHK residences by M3M in collaboration with Franck Muller.",
    ogImageAlt: "Franck Muller Residences luxury apartments in Sector 43, Gurgaon",
  },
  "Max-Estate-59": {
    title: "Max Estate 59 Gurgaon | Luxury 4 & 5 BHK Residences",
    description:
      "Explore Max Estate in Sector 59, Gurgaon. Discover premium 4 & 5 BHK residences on Golf Course Extension Road, designed for luxury, privacy and wellness.",
    keywords:
      "Max Estate 59 Gurgaon, Max Estates Sector 59, Max Estate Sector 59 Gurgaon, Max Estates 59 Gurugram, Max Estate 59 price, Max Estate 59 floor plan, Max Estates Golf Course Extension Road, luxury apartments in Sector 59 Gurgaon, ultra luxury residences in Gurugram, premium residential projects in Gurgaon, upcoming projects in Sector 59 Gurgaon",
    ogDescription:
      "Discover Max Estate 59 in Sector 59, Gurugram. Explore premium luxury residences on Golf Course Extension Road, featuring spacious homes, privacy-focused design and wellness amenities.",
    ogImageAlt: "Max Estate 59 luxury residences in Sector 59, Gurugram",
  },
  "oberoi-360-north-gurgaon": {
    title: "OBEROI 360 North Gurgaon | Luxury 4 & 5 BHK Residences",
    description:
      "Explore OBEROI 360 North in Sector 58, Gurgaon. Discover ultra-luxury 4 & 5 BHK residences by Oberoi Realty on Golf Course Extension Road.",
    keywords:
      "Oberoi 360 North Gurgaon, Oberoi Three Sixty North, Oberoi Realty Gurgaon, Oberoi 360 North Sector 58, Oberoi 360 North price, Oberoi 360 North floor plan, Oberoi 360 North 4 BHK, Oberoi 360 North 5 BHK, Oberoi Realty Sector 58 Gurgaon, luxury apartments in Sector 58 Gurgaon, ultra luxury residences in Gurugram, premium apartments Golf Course Extension Road, Oberoi Realty new project Gurgaon",
    ogDescription:
      "Discover OBEROI 360 North by Oberoi Realty in Sector 58, Gurugram. Explore premium 4 & 5 BHK residences on Golf Course Extension Road with exclusive luxury amenities.",
    ogImageAlt: "OBEROI 360 North luxury residences in Sector 58, Gurgaon",
  },
  "dlf-hamilton-court": {
    title: "DLF Hamilton Court Gurgaon | Luxury 3, 4 & 5 BHK Homes",
    description:
      "Explore DLF Hamilton Court in Sector 28, Gurgaon. Discover spacious 3, 4 & 5 BHK ready-to-move apartments in DLF Phase 4, near Golf Course Road. Enquire now!",
    keywords:
      "DLF Hamilton Court Gurgaon, DLF Hamilton Court Sector 28, DLF Hamilton Court DLF Phase 4, DLF Hamilton Court price, DLF Hamilton Court floor plan, DLF Hamilton Court 3 BHK, DLF Hamilton Court 4 BHK, DLF Hamilton Court 5 BHK, DLF Hamilton Court ready to move, DLF apartments in Gurgaon, luxury apartments in Sector 28 Gurgaon, premium homes in DLF Phase 4, apartments near Golf Course Road Gurgaon",
    ogDescription:
      "Discover DLF Hamilton Court in DLF Phase 4, Sector 28, Gurugram. Explore spacious 3, 4 & 5 BHK ready-to-move residences near Golf Course Road.",
    ogImageAlt: "DLF Hamilton Court residential apartments in Sector 28, Gurgaon",
  },
  "Elan-The-Emperor-Luxe-Sector-106-Gurugram": {
    title: "Elan Emperor Luxe Gurgaon | Luxury 4 & 5 BHK Residences",
    description:
      "Explore Elan Emperor Luxe in Sector 106, Gurgaon. Discover exclusive 4 & 5 BHK luxury residences on Dwarka Expressway with spacious layouts and premium living.",
    keywords:
      "Elan Emperor Luxe Gurgaon, Elan Emperor Luxe Sector 106, Elan Emperor Luxe Dwarka Expressway, Elan Emperor Luxe price, Elan Emperor Luxe floor plan, Elan Emperor Luxe 4 BHK, Elan Emperor Luxe 5 BHK, Elan Emperor Luxe apartments, Elan Group luxury residences Gurgaon, luxury apartments in Sector 106 Gurgaon, ultra luxury apartments Dwarka Expressway, premium residences in Gurugram, branded luxury residences Gurgaon",
    ogDescription:
      "Discover Elan Emperor Luxe in Sector 106, Gurugram. Explore exclusive 4 & 5 BHK luxury residences on Dwarka Expressway, featuring spacious layouts and an exclusive lifestyle.",
    ogImageAlt: "Elan Emperor Luxe luxury residences in Sector 106, Gurugram",
  },
  "m3m-brabus-sector-58-gurgaon": {
    title: "M3M BRABUS Residences Gurgaon | Luxury 4 & 5 BHK Homes",
    description:
      "Discover M3M BRABUS Residences in Sector 58, Gurgaon. Explore ultra-luxury 4 & 5 BHK branded residences on Golf Course Extension Road.",
    keywords:
      "M3M BRABUS Residences Gurgaon, M3M BRABUS Sector 58, M3M BRABUS Gurgaon, M3M BRABUS Golf Course Extension Road, M3M BRABUS price, M3M BRABUS floor plan, M3M BRABUS 4 BHK, M3M BRABUS 5 BHK, BRABUS branded residences Gurgaon, M3M luxury apartments Sector 58, ultra luxury apartments in Gurgaon, branded residences in Gurugram, luxury homes Golf Course Extension Road",
    ogDescription:
      "Explore M3M BRABUS Residences in Sector 58, Gurugram. Discover ultra-luxury branded 4 & 5 BHK residences on Golf Course Extension Road, inspired by the distinctive BRABUS design philosophy.",
    ogImageAlt: "M3M BRABUS branded luxury residences in Sector 58, Gurugram",
  },
  "dlf-the-grove": {
    title: "DLF The Grove Gurgaon | Luxury Residences",
    description:
      "Explore DLF The Grove in Sector 54, Gurgaon. Discover premium low-rise luxury homes in DLF Phase 5. Enquire for price, floor plans and availability.",
    keywords:
      "DLF The Grove Gurgaon, DLF The Grove Sector 54, DLF The Grove price, DLF The Grove floor plan, DLF Phase 5 luxury homes, low-rise luxury residences Gurgaon, luxury properties in Gurgaon",
    ogDescription:
      "Explore DLF The Grove in Sector 54, Gurgaon. Discover premium low-rise luxury homes in DLF Phase 5. Enquire for price, floor plans and availability.",
    ogImageAlt: "DLF The Grove luxury residences in Gurgaon",
  },
  "godrej-vrikshya": {
    title: "Godrej Vrikshya Gurgaon | Luxury 3 & 4 BHK Apartments",
    description:
      "Explore Godrej Vrikshya in Sector 103, Gurgaon. Discover luxury 3 & 4 BHK homes near Dwarka Expressway with resort-style amenities. Enquire today!",
    keywords:
      "Godrej Vrikshya Gurgaon, Godrej Vrikshya Sector 103, Godrej Vrikshya price, Godrej Vrikshya floor plan, Godrej Vrikshya 3 BHK, Godrej Vrikshya 4 BHK, luxury apartments in Gurgaon, Sector 103 properties, Dwarka Expressway residential projects, Godrej Properties Gurgaon",
    ogDescription:
      "Explore Godrej Vrikshya in Sector 103, Gurgaon. Discover luxury 3 & 4 BHK homes near Dwarka Expressway with resort-style amenities. Enquire today!",
    ogImageAlt: "Godrej Vrikshya luxury residences in Sector 103 Gurgaon",
  },
  "DLF-The-Aralias-Sector-42-Gurgaon": {
    title: "DLF The Aralias Gurgaon | Luxury 4 BHK Residences",
    description:
      "Explore DLF The Aralias in Sector 42, Gurgaon. Discover luxury 4 BHK residences and penthouses on Golf Course Road. Enquire for details today!",
    keywords:
      "DLF The Aralias Gurgaon, DLF The Aralias Sector 42, DLF Aralias price, DLF Aralias floor plan, DLF Aralias 4 BHK, DLF Aralias penthouse, luxury apartments in Gurgaon, Golf Course Road luxury homes, DLF Phase 5 properties, ultra luxury residences Gurgaon",
    ogDescription:
      "Explore DLF The Aralias in Sector 42, Gurgaon. Discover luxury 4 BHK residences and penthouses on Golf Course Road. Enquire for details today!",
    ogImageAlt: "DLF The Aralias luxury residences in Sector 42 Gurgaon",
  },
};
