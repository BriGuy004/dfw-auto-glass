import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service The Star District and Stonebriar?",
  answer:
    "Yes. The Star District (75034), Stonebriar (75035), Frisco Square (75034), Phillips Creek Ranch (75033), and Hidden Cove (75036) are all served. Mobile setup works at The Star (Cowboys HQ) corporate parking, Toyota Stadium event lots, Stonebriar Centre, and residential subdivisions throughout the city. Most Frisco addresses fall within standard mobile coverage.",
};

export const friscoCity: LocationPageProps = {
  slug: "frisco",
  name: "Frisco",
  heroSubtitle: `Cracked or shattered windshield in Frisco? Call ${PHONE} and we will connect you with a vetted local Frisco auto glass operator. Mobile service across The Star District, Stonebriar, and the major Frisco subdivisions — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "The Star District",
    "Stonebriar",
    "Frisco Square",
    "Phillips Creek Ranch",
    "Hidden Cove",
    "Plantation Resort",
  ],
  highways: [
    "Dallas North Tollway",
    "Sam Rayburn Tollway (SH-121)",
    "Preston Road",
    "Main Street (FM 720)",
  ],
  zipCodes: ["75033", "75034", "75035", "75036", "75068"],
  intro: [
    "Frisco sits at the intersection of the Dallas North Tollway and the Sam Rayburn Tollway (SH-121), with Preston Road carrying north-south traffic through the heart of the city and Main Street (FM 720) cutting east-west across the older core. The Tollway corridor in particular sees nonstop construction activity as Frisco continues to expand north, and the gravel-haul trucks and concrete trucks that feed those projects produce a steady stream of flying-debris damage on the highway corridors.",
    `Hail season runs from March through June across Collin County, and Frisco sits squarely inside the North Texas hail belt — a single storm can produce hundreds of damaged windshields across Phillips Creek Ranch and Stonebriar in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. Both mobile chip repair and full windshield replacement see steady demand across Frisco, with insurance-assisted and cash-pay options both common. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on the Dallas North Tollway near The Star to a windshield shattered after a Collin County hailstorm, the Frisco operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Frisco, TX — Star District, Stonebriar, Phillips Creek Ranch, Frisco Square. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const friscoFaqs = buildCityFaqs("Frisco", customFaq);
