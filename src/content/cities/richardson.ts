import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service the Telecom Corridor and UTD area?",
  answer:
    "Yes. Telecom Corridor (75081, 75082), CityLine (75082), Canyon Creek (75080), J.J. Pearce (75081), Cottonwood Park (75081), and Heights Park (75081) are all served. Mobile setup works at corporate parking decks along US-75, the UTD campus and surrounding apartment complexes, the Eisemann Center, and residential subdivisions across both sides of US-75. Most Richardson addresses fall within standard mobile coverage.",
};

export const richardsonCity: LocationPageProps = {
  slug: "richardson",
  name: "Richardson",
  heroSubtitle: `Cracked or shattered windshield in Richardson? Call ${PHONE} and we will connect you with a vetted local Richardson auto glass operator. Mobile service across the Telecom Corridor, CityLine, and the rest of Richardson — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Telecom Corridor",
    "Canyon Creek",
    "J.J. Pearce",
    "Cottonwood Park",
    "Heights Park",
    "CityLine",
  ],
  highways: [
    "US-75 (Central Expressway)",
    "President George Bush Turnpike",
    "Belt Line Road",
    "Campbell Road",
  ],
  zipCodes: ["75080", "75081", "75082", "75083", "75085"],
  intro: [
    "Richardson sits along US-75 (Central Expressway), with the President George Bush Turnpike cutting across the north end and Belt Line Road handling east-west traffic through the older core of the city. The Telecom Corridor and CityLine corporate campuses concentrate weekday commuter traffic along US-75, and the construction along the Bush Turnpike — which has been close to nonstop for years — produces a regular supply of flying-debris damage on the highway corridors.",
    `Hail season runs from March through June in North Texas, and storms tracking up US-75 can hit Richardson hard — a single supercell can damage windshields across Canyon Creek and the Telecom Corridor in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Richardson market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on US-75 near the Telecom Corridor to a windshield shattered after a North Texas hailstorm, the Richardson operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Richardson, TX — Telecom Corridor, CityLine, Canyon Creek, J.J. Pearce. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const richardsonFaqs = buildCityFaqs("Richardson", customFaq);
