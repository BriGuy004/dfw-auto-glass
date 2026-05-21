import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Firewheel and the Lake Ray Hubbard area?",
  answer:
    "Yes. Firewheel (75044), Downtown Garland (75040), Duck Creek (75041), South Garland (75043), and the Lake Ray Hubbard area (75043, 75044) are all served. Mobile setup works at Firewheel Town Center, residential subdivisions along Lake Ray Hubbard, the Garland Performing Arts Center, and neighborhoods on both sides of the President George Bush Turnpike. Most Garland addresses fall within standard mobile coverage.",
};

export const garlandCity: LocationPageProps = {
  slug: "garland",
  name: "Garland",
  heroSubtitle: `Cracked or shattered windshield in Garland? Call ${PHONE} and we will connect you with a vetted local Garland auto glass operator. Mobile service across Firewheel, the Lake Ray Hubbard area, and the rest of Garland — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Firewheel",
    "Downtown Garland",
    "Duck Creek",
    "Embree",
    "Lake Ray Hubbard area",
    "South Garland",
  ],
  highways: [
    "I-635 (LBJ Freeway)",
    "I-30",
    "President George Bush Turnpike",
    "Northwest Highway (Loop 12)",
  ],
  zipCodes: ["75040", "75041", "75042", "75043", "75044"],
  intro: [
    "Garland sits at the meeting point of I-635 (LBJ Freeway), I-30, and the President George Bush Turnpike, with Northwest Highway (Loop 12) feeding traffic in from western Dallas. That combination of north-side LBJ freight traffic, east-west commuter flow on I-30 heading toward Lake Ray Hubbard, and the heavy truck volume on Bush Turnpike makes for steady exposure to flying rocks and road debris — the everyday cause of the chips and cracks Garland drivers end up bringing to us.",
    `Hail season runs from March through June in North Texas, and Garland sits in one of the more active hail corridors east of Dallas — a single supercell rolling in off I-30 can take out windshields across Firewheel and the Lake Ray Hubbard neighborhoods in a single afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Garland market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on I-635 near Firewheel to a windshield shattered after a North Texas hailstorm rolling in off Lake Ray Hubbard, the Garland operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Garland, TX — Firewheel, Downtown Garland, Lake Ray Hubbard area, Duck Creek. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const garlandFaqs = buildCityFaqs("Garland", customFaq);
