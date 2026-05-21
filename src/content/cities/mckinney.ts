import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Historic Downtown McKinney and Stonebridge Ranch?",
  answer:
    "Yes. Historic Downtown McKinney (75069), Stonebridge Ranch (75070, 75071), Craig Ranch (75070), Eldorado (75070), Adriatica Village (75070), and Tucker Hill (75071) are all served. Mobile setup works around the Historic Downtown Square, the Adriatica Village shopping district, residential subdivisions across Stonebridge Ranch, and along the US-380 corridor. Most McKinney addresses fall within standard mobile coverage.",
};

export const mckinneyCity: LocationPageProps = {
  slug: "mckinney",
  name: "McKinney",
  heroSubtitle: `Cracked or shattered windshield in McKinney? Call ${PHONE} and we will connect you with a vetted local McKinney auto glass operator. Mobile service across Stonebridge Ranch, Historic Downtown, and the rest of McKinney — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Historic Downtown McKinney",
    "Adriatica Village",
    "Stonebridge Ranch",
    "Craig Ranch",
    "Eldorado",
    "Tucker Hill",
  ],
  highways: [
    "US-75 (Central Expressway)",
    "US-380 (University Drive)",
    "Sam Rayburn Tollway (SH-121)",
    "SH-5 (McDonald Street)",
  ],
  zipCodes: ["75069", "75070", "75071", "75072"],
  intro: [
    "McKinney sits where US-75 (Central Expressway) meets US-380 (University Drive), with the Sam Rayburn Tollway (SH-121) carrying east-west traffic across the southern edge and SH-5 (McDonald Street) running through the historic core. The constant construction along US-380 as McKinney expands west, combined with heavy commuter and freight traffic on US-75 heading up from Plano and Allen, produces the steady stream of flying-debris damage that drives most of the chip and crack work for McKinney drivers.",
    `Hail season runs from March through June across Collin County, and McKinney sits inside the most active stretch of the North Texas hail belt — a single supercell can take out windshields across Stonebridge Ranch and Craig Ranch in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the McKinney market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on US-75 near Stonebridge Ranch to a windshield shattered after a Collin County hailstorm, the McKinney operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in McKinney, TX — Historic Downtown McKinney, Stonebridge Ranch, Adriatica Village, Craig Ranch. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const mckinneyFaqs = buildCityFaqs("McKinney", customFaq);
