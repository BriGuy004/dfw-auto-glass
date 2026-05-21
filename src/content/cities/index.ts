import type { LocationPageProps } from "@/components/LocationPage";
import { carrolltonCity, carrolltonFaqs } from "./carrollton";
import { dallasCity, dallasFaqs } from "./dallas";
import { friscoCity, friscoFaqs } from "./frisco";
import { garlandCity, garlandFaqs } from "./garland";
import { irvingCity, irvingFaqs } from "./irving";
import { lewisvilleCity, lewisvilleFaqs } from "./lewisville";
import { mckinneyCity, mckinneyFaqs } from "./mckinney";
import { mesquiteCity, mesquiteFaqs } from "./mesquite";
import { planoCity, planoFaqs } from "./plano";
import { richardsonCity, richardsonFaqs } from "./richardson";

export interface CityEntry {
  data: LocationPageProps;
  faqs: { question: string; answer: string }[];
}

export const citiesBySlug: Record<string, CityEntry> = {
  carrollton: { data: carrolltonCity, faqs: carrolltonFaqs },
  dallas: { data: dallasCity, faqs: dallasFaqs },
  frisco: { data: friscoCity, faqs: friscoFaqs },
  garland: { data: garlandCity, faqs: garlandFaqs },
  irving: { data: irvingCity, faqs: irvingFaqs },
  lewisville: { data: lewisvilleCity, faqs: lewisvilleFaqs },
  mckinney: { data: mckinneyCity, faqs: mckinneyFaqs },
  mesquite: { data: mesquiteCity, faqs: mesquiteFaqs },
  plano: { data: planoCity, faqs: planoFaqs },
  richardson: { data: richardsonCity, faqs: richardsonFaqs },
};

export function getCityEntry(slug: string): CityEntry | undefined {
  return citiesBySlug[slug];
}
