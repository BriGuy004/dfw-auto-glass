import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Old Downtown Carrollton and Hebron?",
  answer:
    "Yes. Old Downtown Carrollton (75006), Hebron (75010), Trinity Mills (75007), Indian Creek (75007), and Highland Hills (75007) are all served. Mobile setup works around the Old Downtown Carrollton Square, residential subdivisions along Hebron Parkway, and neighborhoods on both sides of the President George Bush Turnpike. Most Carrollton addresses fall within standard mobile coverage.",
};

export const carrolltonCity: LocationPageProps = {
  slug: "carrollton",
  name: "Carrollton",
  heroSubtitle: `Cracked or shattered windshield in Carrollton? Call ${PHONE} and we will connect you with a vetted local Carrollton auto glass operator. Mobile service across Old Downtown Carrollton, Hebron, and the rest of Carrollton — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Old Downtown Carrollton",
    "Hebron",
    "Trinity Mills",
    "Indian Creek",
    "Highland Hills",
    "Castle Hills (south)",
  ],
  highways: [
    "I-35E (Stemmons Freeway)",
    "President George Bush Turnpike",
    "Belt Line Road",
    "Sam Rayburn Tollway (SH-121, north edge)",
  ],
  zipCodes: ["75006", "75007", "75010"],
  intro: [
    "Carrollton sits along I-35E (Stemmons Freeway), with the President George Bush Turnpike cutting east-west across the heart of the city and Belt Line Road carrying older commuter traffic through the older neighborhoods. The Sam Rayburn Tollway (SH-121) runs just north along the Lewisville line, and the truck and freight traffic moving up I-35E toward Lewisville and Denton is one of the more reliable producers of flying-debris damage anywhere in the north metro.",
    `Hail season runs from March through June in North Texas, and Carrollton sits in a hail-active corridor — storms moving east off I-35E can damage windshields across Hebron and Trinity Mills in a single afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Carrollton market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on I-35E near Hebron to a windshield shattered after a North Texas hailstorm, the Carrollton operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Carrollton, TX — Old Downtown Carrollton, Hebron, Trinity Mills, Indian Creek. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const carrolltonFaqs = buildCityFaqs("Carrollton", customFaq);
