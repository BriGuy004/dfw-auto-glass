import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Town East and Downtown Mesquite?",
  answer:
    "Yes. Town East (75150), Downtown Mesquite (75149), Northwest Mesquite (75150), Skyline (75149), and Creek Crossing (75180) are all served. Mobile setup works around Town East Mall, the Mesquite Championship Rodeo, the Mesquite Arts Center, and residential subdivisions on both sides of I-635. Most Mesquite addresses fall within standard mobile coverage.",
};

export const mesquiteCity: LocationPageProps = {
  slug: "mesquite",
  name: "Mesquite",
  heroSubtitle: `Cracked or shattered windshield in Mesquite? Call ${PHONE} and we will connect you with a vetted local Mesquite auto glass operator. Mobile service across Town East, Downtown Mesquite, and the rest of Mesquite — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Downtown Mesquite",
    "Town East",
    "Northwest Mesquite",
    "Skyline",
    "Hagan Hill",
    "Creek Crossing",
  ],
  highways: [
    "I-635 (LBJ Freeway)",
    "I-30",
    "US-80",
    "Town East Boulevard",
  ],
  zipCodes: ["75149", "75150", "75180", "75181"],
  intro: [
    "Mesquite sits at the intersection of I-635 (LBJ Freeway), I-30, and US-80, with Town East Boulevard handling commercial and retail traffic across the heart of the city. The combination of I-635 freight flow on the west side, I-30 commuter traffic moving east toward Rockwall, and US-80 carrying long-haul trucks toward east Texas produces some of the densest highway-debris exposure anywhere on the east side of the metroplex — the everyday reason Mesquite drivers end up needing chip or windshield work.",
    `Hail season runs from March through June in North Texas, and Mesquite catches a fair share of the storms moving east across Dallas County. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Mesquite market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on I-635 near Town East to a windshield shattered after a North Texas hailstorm, the Mesquite operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Mesquite, TX — Town East, Downtown Mesquite, Northwest Mesquite, Skyline. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const mesquiteFaqs = buildCityFaqs("Mesquite", customFaq);
