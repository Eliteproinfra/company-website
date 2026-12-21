/** Hand-written search metadata for individual listings. */
export type PropertySeo = {
  /** Used verbatim for both <title> and og:title (no site-name suffix). */
  title: string;
  description: string;
  keywords?: string;
  ogDescription: string;
  /** Falls back to the listing title. */
  ogImageAlt?: string;
};

/**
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
};
